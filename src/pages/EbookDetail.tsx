import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import BottomNavigation from "@/components/BottomNavigation";
import { ArrowLeft, Download, BookOpen, Loader2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

interface EbookDetails {
  id: number;
  title: string;
  author: string;
  cover_image: string;
  category: string;
  description: string;
  content: string;
  release_date: string;
}

const EbookDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [ebook, setEbook] = useState<EbookDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEbookDetail = async () => {
      try {
        const response = await fetch(`http://localhost/api/ebook_detail.php?id=${id}`);
        if (!response.ok) {
          throw new Error("Ebook not found");
        }
        const data = await response.json();
        setEbook(data);
      } catch (error) {
        console.error("Failed to fetch ebook details:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchEbookDetail();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!ebook) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <BookOpen size={48} className="text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">E-Book Not Found</h2>
        <p className="text-muted-foreground">The requested e-book could not be found.</p>
        <Button onClick={() => navigate('/ebook')} className="mt-4">Back to Library</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="mr-4">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold truncate">{ebook.title}</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Ebook Info */}
        <Card className="p-4 flex flex-col sm:flex-row gap-4">
          <img src={ebook.cover_image} alt={ebook.title} className="w-full sm:w-1/3 h-auto object-cover rounded-lg" />
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{ebook.title}</h2>
            <p className="text-lg text-muted-foreground mb-2">by {ebook.author}</p>
            <div className="flex gap-2 mb-4">
              <Badge variant="secondary">{ebook.category}</Badge>
              <Badge variant="outline">Released: {new Date(ebook.release_date).toLocaleDateString()}</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{ebook.description}</p>
            <div className="flex gap-2">
              <Button className="flex-1">
                <BookOpen size={16} className="mr-2" />
                Baca Sekarang
              </Button>
              <Button variant="outline" className="flex-1">
                <Download size={16} className="mr-2" />
                Download
              </Button>
            </div>
          </div>
        </Card>

        {/* Content Preview */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3 text-lg">Content Preview</h3>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <p>{ebook.content.substring(0, 500)}...</p>
          </div>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default EbookDetail;
