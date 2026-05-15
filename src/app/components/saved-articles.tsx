import { useState, useEffect } from "react";
import { MapPin, Clock, Bookmark, Share2, Trash2 } from "lucide-react";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface NewsArticle {
  id: number;
  title: string;
  summary: string;
  category: string;
  location: string;
  city: string;
  timeAgo: string;
  imageUrl: string;
  isTrending?: boolean;
  savedAt?: string;
}

const mockNews: NewsArticle[] = [
  // San Francisco News
  {
    id: 1,
    title: "City Council Approves New Downtown Development Plan",
    summary:
      "The council voted 7-2 to approve the mixed-use development that will bring 500 new housing units and retail space to the downtown area.",
    category: "Local Politics",
    location: "Downtown",
    city: "San Francisco",
    timeAgo: "2h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1679697795362-63e6c722cccc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwY291bmNpbCUyMG1lZXRpbmd8ZW58MXx8fHwxNzc3MjU2Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    isTrending: true,
  },
  {
    id: 2,
    title: "Severe Weather Alert: Thunderstorms Expected This Evening",
    summary:
      "Meteorologists warn of possible flash flooding and strong winds. Residents advised to stay indoors between 6-10 PM.",
    category: "Weather",
    location: "Citywide",
    city: "San Francisco",
    timeAgo: "3h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1653058221377-96690fa50146?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWF0aGVyJTIwc3Rvcm0lMjBjbG91ZHN8ZW58MXx8fHwxNzc3MjU2Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    isTrending: true,
  },
  {
    id: 3,
    title: "Major Traffic Delays on Highway 101 After Morning Accident",
    summary:
      "A multi-vehicle collision near Exit 42 has caused significant delays. All lanes are expected to reopen by noon.",
    category: "Traffic",
    location: "Highway 101",
    city: "San Francisco",
    timeAgo: "5h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1776612649346-c72a8de37463?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFmZmljJTIwYWNjaWRlbnQlMjBzY2VuZXxlbnwxfHx8fDE3NzcyNTY3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    title: "Local Bakery Wins National Award for Best Sourdough",
    summary:
      "Downtown's beloved 'Rise & Shine Bakery' takes home gold at the National Artisan Bread Competition.",
    category: "Community",
    location: "Downtown",
    city: "San Francisco",
    timeAgo: "8h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1610320022580-5295faad847c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NhbCUyMGJ1c2luZXNzJTIwc3RvcmVmcm9udHxlbnwxfHx8fDE3NzcyNTY3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    title: "Annual Spring Festival Returns to Central Park This Weekend",
    summary:
      "The three-day event features live music, food vendors, and family activities. Free admission for all ages.",
    category: "Events",
    location: "Central Park",
    city: "San Francisco",
    timeAgo: "12h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1654868537177-86c35bb6b226?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NhbCUyMGNvbW11bml0eSUyMGV2ZW50fGVufDF8fHx8MTc3NzI1Njc5OHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 6,
    title: "New Bike Lanes to Be Installed Along Main Street",
    summary:
      "City announces $2M investment in cycling infrastructure to improve safety and reduce traffic congestion.",
    category: "Transportation",
    location: "Main Street",
    city: "San Francisco",
    timeAgo: "1d ago",
    imageUrl:
      "https://images.unsplash.com/photo-1768609956745-df3a7bc597aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwYnJlYWtpbmclMjBuZXdzfGVufDF8fHx8MTc3NzI1Njc5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  // Portland News
  {
    id: 7,
    title: "Portland Mayor Announces New Green Energy Initiative",
    summary:
      "The city commits $15M to renewable energy projects, aiming to be carbon neutral by 2030. Solar panel installations will begin next month.",
    category: "Local Politics",
    location: "City Hall",
    city: "Portland",
    timeAgo: "1h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsc3xlbnwxfHx8fDE3NzcyNTY3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    isTrending: true,
  },
  {
    id: 8,
    title: "Record Rainfall Expected Through the Weekend",
    summary:
      "Weather service issues flood watch for low-lying areas. Up to 3 inches of rain forecasted over the next 48 hours.",
    category: "Weather",
    location: "Metro Area",
    city: "Portland",
    timeAgo: "2h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWluJTIwY2l0eXxlbnwxfHx8fDE3NzcyNTY3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 9,
    title: "Food Cart Festival Takes Over Pioneer Square",
    summary:
      "Over 50 local food vendors gather for the annual spring festival. Event runs Saturday and Sunday from 10am-8pm.",
    category: "Events",
    location: "Pioneer Square",
    city: "Portland",
    timeAgo: "4h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZmVzdGl2YWx8ZW58MXx8fHwxNzc3MjU2Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    isTrending: true,
  },
  {
    id: 10,
    title: "Bridge Construction Causes Morning Commute Delays",
    summary:
      "Hawthorne Bridge closed to vehicle traffic until 2pm for emergency repairs. Use Morrison or Burnside as alternatives.",
    category: "Traffic",
    location: "Hawthorne Bridge",
    city: "Portland",
    timeAgo: "6h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1581094271901-8022df4466f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZ2UlMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzc3MjU2Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 11,
    title: "Local Coffee Roaster Expands to Three New Locations",
    summary:
      "Portland's Stumptown Coffee announces expansion into suburban neighborhoods, creating 45 new jobs in the community.",
    category: "Community",
    location: "Multiple Locations",
    city: "Portland",
    timeAgo: "10h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wfGVufDF8fHx8MTc3NzI1Njc5OHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 12,
    title: "New Light Rail Extension to Open Next Month",
    summary:
      "MAX Orange Line extension will connect downtown to Milwaukie, reducing commute times by an estimated 25 minutes.",
    category: "Transportation",
    location: "Orange Line",
    city: "Portland",
    timeAgo: "14h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWdodCUyMHJhaWx8ZW58MXx8fHwxNzc3MjU2Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

type TabType = "all" | "politics" | "weather" | "events" | "other";

export function SavedArticles() {
  const [savedArticleIds, setSavedArticleIds] = useState<Set<number>>(
    new Set()
  );
  const [activeTab, setActiveTab] = useState<TabType>("all");

  useEffect(() => {
    const saved = localStorage.getItem("newsapp_saved_articles");
    if (saved) {
      setSavedArticleIds(new Set(JSON.parse(saved)));
    }
  }, []);

  const syncSavedArticles = () => {
    const saved = localStorage.getItem("newsapp_saved_articles");
    if (saved) {
      setSavedArticleIds(new Set(JSON.parse(saved)));
    }
  };

  useEffect(() => {
    window.addEventListener("storage", syncSavedArticles);
    const interval = setInterval(syncSavedArticles, 1000);
    return () => {
      window.removeEventListener("storage", syncSavedArticles);
      clearInterval(interval);
    };
  }, []);

  const removeSaved = (articleId: number) => {
    const newSet = new Set(savedArticleIds);
    newSet.delete(articleId);
    setSavedArticleIds(newSet);
    localStorage.setItem(
      "newsapp_saved_articles",
      JSON.stringify(Array.from(newSet))
    );
  };

  const savedArticles = mockNews.filter((article) =>
    savedArticleIds.has(article.id)
  );

  const filteredArticles = savedArticles.filter((article) => {
    if (activeTab === "all") return true;
    if (activeTab === "politics")
      return article.category === "Local Politics";
    if (activeTab === "weather") return article.category === "Weather";
    if (activeTab === "events") return article.category === "Events";
    return !["Local Politics", "Weather", "Events"].includes(article.category);
  });

  const tabs: { id: TabType; label: string }[] = [
    { id: "all", label: "All" },
    { id: "politics", label: "Politics" },
    { id: "weather", label: "Weather" },
    { id: "events", label: "Events" },
    { id: "other", label: "Other" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Saved Articles
          </h1>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {tabs.map((tab) => (
              <Badge
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "outline"}
                className="rounded-full px-4 py-1 whitespace-nowrap cursor-pointer"
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </Badge>
            ))}
          </div>
        </div>
      </header>

      {/* Saved Articles List */}
      <div className="px-4 py-4 space-y-4 max-w-md mx-auto">
        {filteredArticles.length === 0 ? (
          <div className="text-center py-12">
            <Bookmark className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              No saved articles
            </h3>
            <p className="text-sm text-gray-500">
              {activeTab === "all"
                ? "Save articles from the news feed to read them later"
                : `No saved articles in ${activeTab}`}
            </p>
          </div>
        ) : (
          filteredArticles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
            >
              {/* Article Image */}
              <div className="relative aspect-[16/9] bg-gray-200">
                <ImageWithFallback
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <Badge
                  variant="secondary"
                  className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm"
                >
                  {article.category}
                </Badge>
              </div>

              {/* Article Content */}
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {article.title}
                </h2>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {article.summary}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{article.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{article.timeAgo}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => removeSaved(article.id)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Remove</span>
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
