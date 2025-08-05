import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import NotificationIcon from "@/components/NotificationIcon";
import BottomNavigation from "@/components/BottomNavigation";
import { Loader2, Image as ImageIcon, Video, Calendar, User, MessageSquare } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface GalleryItem {
  id: number;
  class_date: string;
  subject: string;
  media_url: string;
  teacher_notes: string;
  teacher_name: string;
}

const Gallery = () => {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGalleryData = async () => {
      try {
        const response = await fetch('/api/gallery.php');
        const data = await response.json();
        if (data.success) {
          setGalleryItems(data.gallery);
        }
      } catch (error) {
        console.error("Failed to fetch gallery data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryData();
  }, []);

  const isVideo = (url: string) => {
    return ['.mp4', '.mov', '.avi', '.webm'].some(ext => url.toLowerCase().endsWith(ext));
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 flex justify-between items-center sticky top-0 z-40">
        <h1 className="text-xl font-bold">My Gallery</h1>
        <NotificationIcon />
      </div>

      <div className="p-4">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : galleryItems.length === 0 ? (
          <div className="text-center py-16">
            <ImageIcon size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold">Galeri Masih Kosong</h3>
            <p className="text-muted-foreground">Dokumentasi kelas Anda akan muncul di sini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryItems.map((item) => (
              <Dialog key={item.id}>
                <DialogTrigger asChild>
                  <Card className="overflow-hidden cursor-pointer group animate-fade-in">
                    <div className="relative aspect-square bg-muted">
                      {isVideo(item.media_url) ? (
                        <>
                          <video src={item.media_url} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                            <Video size={32} className="text-white/80" />
                          </div>
                        </>
                      ) : (
                        <img src={item.media_url} alt={item.subject} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      )}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                        <p className="text-white text-xs font-semibold truncate">{item.subject}</p>
                        <p className="text-white/80 text-xs flex items-center"><Calendar size={12} className="mr-1" /> {new Date(item.class_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                    </div>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>{item.subject}</DialogTitle>
                  </DialogHeader>
                  <div className="mt-4">
                    {isVideo(item.media_url) ? (
                      <video src={item.media_url} controls className="w-full rounded-lg" />
                    ) : (
                      <img src={item.media_url} alt={item.subject} className="w-full rounded-lg" />
                    )}
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <User size={14} className="mr-2" />
                        <span>Diambil oleh: <strong>{item.teacher_name}</strong></span>
                      </div>
                      {item.teacher_notes && (
                        <div className="flex items-start text-sm text-muted-foreground">
                          <MessageSquare size={14} className="mr-2 mt-1" />
                          <p className="flex-1">Catatan: <em>"{item.teacher_notes}"</em></p>
                        </div>
                      )}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Gallery;
