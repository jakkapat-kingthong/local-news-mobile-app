import { useState, useEffect } from "react";
import { MapPin, Clock, Bookmark, Share2, TrendingUp, ChevronDown, AlertTriangle, ExternalLink, X, Volume2, Pause, Sparkles } from "lucide-react";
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
  isEmergency?: boolean;
}

interface Ad {
  id: string;
  type: "ad";
  title: string;
  description: string;
  imageUrl: string;
  sponsor: string;
  ctaText: string;
  ctaUrl: string;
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
    isEmergency: true,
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
    isEmergency: true,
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

const mockAds: Ad[] = [
  {
    id: "ad1",
    type: "ad",
    title: "Discover the Best Coffee in Your City",
    description: "Visit our newly opened artisan coffee shop. First cup free for new customers!",
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzc3MjU2Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    sponsor: "Brew & Co.",
    ctaText: "Learn More",
    ctaUrl: "#",
  },
  {
    id: "ad2",
    type: "ad",
    title: "Your Next Adventure Starts Here",
    description: "Explore local trails and outdoor activities. Download the TrailFinder app today.",
    imageUrl:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjB0cmFpbHxlbnwxfHx8fDE3NzcyNTY3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    sponsor: "TrailFinder",
    ctaText: "Download App",
    ctaUrl: "#",
  },
  {
    id: "ad3",
    type: "ad",
    title: "Fresh Groceries Delivered to Your Door",
    description: "Same-day delivery available. Use code LOCAL20 for 20% off your first order.",
    imageUrl:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGdyb2Nlcmllc3xlbnwxfHx8fDE3NzcyNTY3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    sponsor: "FreshMart",
    ctaText: "Shop Now",
    ctaUrl: "#",
  },
];

export function NewsFeed() {
  const [user, setUser] = useState<{ name: string; location: string } | null>(
    null
  );
  const [savedArticles, setSavedArticles] = useState<Set<number>>(new Set());
  const [selectedCity, setSelectedCity] = useState<string>("San Francisco");
  const [selectedCategory, setSelectedCategory] = useState<string>("All News");
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [alertLocations, setAlertLocations] = useState<string[]>([]);
  const [emergencyAlerts, setEmergencyAlerts] = useState<NewsArticle[]>([]);
  const [showEmergencyBanner, setShowEmergencyBanner] = useState(false);
  const [playingArticleId, setPlayingArticleId] = useState<number | null>(null);
  const [playingSummary, setPlayingSummary] = useState(false);

  const cities = ["San Francisco", "Portland"];
  const categories = ["All News", "Politics", "Weather", "Events", "Traffic", "Community", "Transportation"];

  useEffect(() => {
    const userData = localStorage.getItem("newsapp_user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    const saved = localStorage.getItem("newsapp_saved_articles");
    if (saved) {
      setSavedArticles(new Set(JSON.parse(saved)));
    }

    const savedAlertLocations = localStorage.getItem("newsapp_alert_locations");
    if (savedAlertLocations) {
      setAlertLocations(JSON.parse(savedAlertLocations));
    }
  }, []);

  useEffect(() => {
    const alerts = mockNews.filter(
      (article) => article.isEmergency && alertLocations.includes(article.city)
    );
    setEmergencyAlerts(alerts);
    if (alerts.length > 0) {
      setShowEmergencyBanner(true);
    }
  }, [alertLocations]);

  const toggleSave = (articleId: number) => {
    setSavedArticles((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(articleId)) {
        newSet.delete(articleId);
      } else {
        newSet.add(articleId);
      }
      localStorage.setItem(
        "newsapp_saved_articles",
        JSON.stringify(Array.from(newSet))
      );
      return newSet;
    });
  };

  const filteredNews = mockNews.filter((article) => {
    const matchesCity = article.city === selectedCity;
    const matchesCategory =
      selectedCategory === "All News" ||
      article.category.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesCity && matchesCategory;
  });

  const mixAdsWithNews = (articles: NewsArticle[]) => {
    const mixed: (NewsArticle | Ad)[] = [];
    articles.forEach((article, index) => {
      mixed.push(article);
      if ((index + 1) % 3 === 0 && mockAds[Math.floor(index / 3) % mockAds.length]) {
        mixed.push(mockAds[Math.floor(index / 3) % mockAds.length]);
      }
    });
    return mixed;
  };

  const contentWithAds = mixAdsWithNews(filteredNews);

  const todaysSummary = {
    date: new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    highlights: filteredNews.slice(0, 3).map((article) => ({
      category: article.category,
      headline: article.title,
    })),
    totalArticles: filteredNews.length,
  };

  const toggleAudioPlayback = (articleId: number) => {
    if (playingArticleId === articleId) {
      setPlayingArticleId(null);
    } else {
      setPlayingArticleId(articleId);
      setTimeout(() => setPlayingArticleId(null), 3000);
    }
  };

  const toggleSummaryPlayback = () => {
    if (playingSummary) {
      setPlayingSummary(false);
    } else {
      setPlayingSummary(true);
      setTimeout(() => setPlayingSummary(false), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Emergency Alert Banner */}
      {showEmergencyBanner && emergencyAlerts.length > 0 && (
        <div className="bg-red-600 text-white sticky top-0 z-20">
          <div className="px-4 py-3 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm mb-1">Emergency Alert</p>
              <p className="text-sm opacity-95">
                {emergencyAlerts[0].title} in {emergencyAlerts[0].city}
              </p>
            </div>
            <button
              onClick={() => setShowEmergencyBanner(false)}
              className="flex-shrink-0 hover:bg-red-700 rounded p-1 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">LocalNews</h1>
              {/* City Selector */}
              <div className="relative mt-1">
                <button
                  onClick={() => setShowCityDropdown(!showCityDropdown)}
                  className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>{selectedCity}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {showCityDropdown && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-20 min-w-[150px]">
                    {cities.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          setSelectedCity(city);
                          setShowCityDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                          selectedCity === city
                            ? "text-blue-600 font-medium"
                            : "text-gray-700"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="rounded-full px-4 py-1 whitespace-nowrap cursor-pointer"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </header>

      {/* News Feed */}
      <div className="px-4 py-4 space-y-4 max-w-md mx-auto">
        {/* Today's Summary */}
        {filteredNews.length > 0 && (
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl overflow-hidden shadow-lg border border-indigo-300 text-white">
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  <h2 className="text-lg font-bold">Today's Summary</h2>
                </div>
                <button
                  onClick={toggleSummaryPlayback}
                  className={`p-2 rounded-full transition-colors ${
                    playingSummary
                      ? "bg-white/30 text-white"
                      : "bg-white/20 hover:bg-white/30 text-white"
                  }`}
                >
                  {playingSummary ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              <p className="text-sm text-white/90 mb-3">{todaysSummary.date}</p>

              <div className="space-y-2 mb-4">
                {todaysSummary.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                    <div>
                      <Badge
                        variant="secondary"
                        className="bg-white/20 text-white border-0 text-xs mb-1"
                      >
                        {highlight.category}
                      </Badge>
                      <p className="text-sm font-medium">{highlight.headline}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/20">
                <p className="text-xs text-white/80">
                  {todaysSummary.totalArticles} articles today
                </p>
                <p className="text-xs text-white/80">{selectedCity}</p>
              </div>
            </div>
          </div>
        )}

        {contentWithAds.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              No articles found
            </h3>
            <p className="text-sm text-gray-500">
              Try selecting a different category or location
            </p>
          </div>
        ) : (
          contentWithAds.map((item) =>
            "type" in item && item.type === "ad" ? (
              <div
                key={item.id}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl overflow-hidden shadow-sm border border-blue-100"
              >
                <div className="px-3 py-1.5 bg-blue-100/50 border-b border-blue-200">
                  <p className="text-xs text-blue-700 font-medium">Sponsored</p>
                </div>
                <div className="relative aspect-[16/9] bg-gray-200">
                  <ImageWithFallback
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-blue-600 font-medium mb-1">
                    {item.sponsor}
                  </p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                    <span>{item.ctaText}</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <article
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
              >
            {/* Article Image */}
            <div className="relative aspect-[16/9] bg-gray-200">
              <ImageWithFallback
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              {item.isEmergency && (
                <div className="absolute top-3 right-3">
                  <Badge className="bg-red-600 text-white border-0 gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Emergency
                  </Badge>
                </div>
              )}
              {item.isTrending && (
                <div className="absolute top-3 left-3">
                  <Badge className="bg-red-600 text-white border-0 gap-1">
                    <TrendingUp className="w-3 h-3" />
                    Trending
                  </Badge>
                </div>
              )}
              <Badge
                variant="secondary"
                className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm"
              >
                {item.category}
              </Badge>
            </div>

            {/* Article Content */}
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {item.title}
              </h2>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {item.summary}
              </p>

              {/* Meta Info */}
              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{item.timeAgo}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                <button
                  onClick={() => toggleAudioPlayback(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                    playingArticleId === item.id
                      ? "bg-purple-50 text-purple-600"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {playingArticleId === item.id ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Playing</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      <span>Listen</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => toggleSave(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                    savedArticles.has(item.id)
                      ? "bg-blue-50 text-blue-600"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={savedArticles.has(item.id) ? "currentColor" : "none"}
                  />
                  <span>{savedArticles.has(item.id) ? "Saved" : "Save"}</span>
                </button>
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </article>
            )
          )
        )}
      </div>
    </div>
  );
}
