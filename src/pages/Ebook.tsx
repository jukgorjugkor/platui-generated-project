import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import BottomNavigation from "@/components/BottomNavigation";
import { ArrowLeft, Search, BookOpen, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface EbookItem {
  id: number;
  title: string;
  author: string;
  cover_image: string;
  category: string;
  release_date: string;
}

const Ebook = () => {
  const navigate = useNavigate();
  const [ebooks, setEbooks] = useState<EbookItem[]>([]);
  const [filteredEbooks, setFilteredEbooks] = useState<EbookItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchEbooks = async () => {
      try {
        const response = await fetch('http://localhost/api/ebooks.php');
        const data = await response.json();
        setEbooks(data);
        setFilteredEbooks(data);
      } catch (error) {
        console.error("Failed to fetch ebooks:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEbooks();
  }, []);

  useEffect(() => {
    const results = ebooks.filter(ebook =>
      ebook.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ebook.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEbooks(results);
  }, [searchTerm, ebooks]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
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
        <h1 className="text-xl font-bold">E-Book</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Cari e-book atau penulis..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Ebook List */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredEbooks.map((ebook) => (
            <Card 
              key={ebook.id} 
              className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate(`/ebook/${ebook.id}`)}
            >
              <img src={ebook.cover_image} alt={ebook.title} className="w-full h-40 object-cover" />
              <div className="p-3">
                <h3 className="font-semibold text-sm truncate">{ebook.title}</h3>
                <p className="text-xs text-muted-foreground truncate">{ebook.author}</p>
                <Badge variant="secondary" className="mt-2 text-xs">{ebook.category}</Badge>
              </div>
            </Card>
          ))}
        </div>
        {filteredEbooks.length === 0 && (
          <div className="text-center py-10">
            <BookOpen size={40} className="mx-auto text-muted-foreground" />
            <p className="mt-2 text-muted-foreground">No e-books found.</p>
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Ebook;
