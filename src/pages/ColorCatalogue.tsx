import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Paintbrush, ArrowRight, X } from "lucide-react";
import { nerolacColors, NerolacColor } from "@/data/nerolacColors";
import { cn } from "@/lib/utils";

const CATEGORY_STYLES: Record<string, { color: string; label: string }> = {
  "Whites": { color: "#FFFFFF", label: "Whites" },
  "Reds & Pinks": { color: "#E62020", label: "Reds & Pinks" },
  "Oranges": { color: "#FD5E53", label: "Oranges" },
  "Yellows": { color: "#FFD700", label: "Yellows" },
  "Greens": { color: "#4C9A2A", label: "Greens" },
  "Blues": { color: "#0000FF", label: "Blues" },
  "Violets": { color: "#800080", label: "Violets" },
  "Browns & Beiges": { color: "#8B4513", label: "Browns" },
  "Greys": { color: "#708090", label: "Greys" },
};

const ColorCatalogue = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const initialCategory = Object.keys(nerolacColors)[0];
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [visualizeColor, setVisualizeColor] = useState<NerolacColor | null>(null);

  // Get all colors from all categories for search
  const allColors = Object.values(nerolacColors).flat();

  // Filter colors based on search query
  const filteredColors = searchQuery
    ? allColors.filter(
      (color) =>
        color.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (color.code && color.code.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    : nerolacColors[selectedCategory] || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="section-spacing pt-24 pb-20">
        <div className="container-custom">
          {/* Header Section */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-2 animate-fade-in-up">
              Colour Catalogue
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Paint Your Imagination
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Explore our extensive palette of over 1500+ shades. Find the perfect color to bring your walls to life.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-16 relative z-10 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-purple-500 to-orange-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by color name or code (e.g., 'Wild Rose' or '2168')..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-lg bg-card border-border/50 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all font-light"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
            {searchQuery && (
              <p className="text-sm text-center mt-3 text-muted-foreground animate-fade-in">
                Found {filteredColors.length} match{filteredColors.length !== 1 ? 'es' : ''}
              </p>
            )}
          </div>

          {/* Spectrum Navigation (Hidden if searching) */}
          {!searchQuery && (
            <div className="mb-12 overflow-x-auto pb-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <div className="flex justify-start md:justify-center min-w-max gap-4 px-4">
                {Object.keys(nerolacColors).map((category) => {
                  const style = CATEGORY_STYLES[category] || { color: "#ccc", label: category };
                  const isSelected = selectedCategory === category;

                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        "group flex flex-col items-center gap-3 transition-all duration-300",
                        isSelected ? "scale-110" : "hover:scale-105 opacity-70 hover:opacity-100"
                      )}
                    >
                      <div
                        className={cn(
                          "w-14 h-14 rounded-full shadow-md border-2 transition-all duration-300 relative overflow-hidden",
                          isSelected ? "border-primary ring-4 ring-primary/10 shadow-xl" : "border-border"
                        )}
                        style={{ backgroundColor: style.color }}
                      >
                        {/* Shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <span className={cn(
                        "text-sm font-medium transition-colors",
                        isSelected ? "text-primary" : "text-muted-foreground"
                      )}>
                        {style.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Color Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            {filteredColors.map((color, index) => (
              <Dialog key={`${color.code}-${index}`}>
                <DialogTrigger asChild>
                  <div
                    onClick={() => setVisualizeColor(color)}
                    className="group cursor-pointer bg-card rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 ease-out"
                  >
                    {/* Color Swatch */}
                    <div
                      className="aspect-[4/3] w-full relative group-hover:scale-105 transition-transform duration-700"
                      style={{ backgroundColor: color.hex }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/10 backdrop-blur-[1px]">
                        <span className="bg-white/90 text-foreground px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          <Paintbrush className="w-3 h-3" />
                          Visualize
                        </span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-4 bg-card group-hover:bg-muted/30 transition-colors">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-foreground line-clamp-1" title={color.name}>
                          {color.name}
                        </h3>
                      </div>
                      <div className="flex justify-between items-center text-xs text-muted-foreground">
                        <span className="font-mono bg-muted px-1.5 py-0.5 rounded">
                          {color.code}
                        </span>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center text-primary">
                          Details <ArrowRight className="w-3 h-3 ml-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                </DialogTrigger>

                {/* Visualizer Modal */}
                <DialogContent className="max-w-4xl p-0 overflow-hidden bg-background border-none shadow-2xl">
                  <div className="grid md:grid-cols-3 h-full max-h-[90vh]">
                    {/* Visualizer View */}
                    <div className="md:col-span-2 relative bg-muted/20 min-h-[400px] flex items-center justify-center overflow-hidden">
                      {/* Room Image - Using a placeholder living room */}
                      <img
                        src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop"
                        alt="Room Visualizer"
                        className="absolute inset-0 w-full h-full object-cover grayscale opacity-90"
                      />

                      {/* Color Overlay */}
                      <div
                        className="absolute inset-0 mix-blend-multiply transition-colors duration-500"
                        style={{ backgroundColor: color.hex }}
                      />

                      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                        <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg">
                          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Visualizing</p>
                          <p className="text-lg font-bold text-foreground">{color.name}</p>
                        </div>
                        <div className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded text-xs">
                          Preview Mode
                        </div>
                      </div>
                    </div>

                    {/* Sidebar Details */}
                    <div className="p-6 md:p-8 flex flex-col h-full bg-card">
                      <div className="flex-1">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-bold mb-1">{color.name}</DialogTitle>
                          <p className="text-muted-foreground text-sm font-mono mb-6">Code: {color.code}</p>
                        </DialogHeader>

                        <div className="space-y-6">
                          <div className="space-y-2">
                            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Color Details</label>
                            <div className="flex items-center gap-4 p-3 rounded-lg border border-border bg-muted/20">
                              <div
                                className="w-16 h-16 rounded-md shadow-inner border border-border/10"
                                style={{ backgroundColor: color.hex }}
                              />
                              <div>
                                <p className="font-medium text-foreground">Dominant Shade</p>
                                <p className="text-sm text-muted-foreground">{color.category}</p>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Recommended Products</label>
                            <div className="p-3 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer bg-card hover:shadow-sm">
                              <p className="font-medium text-sm">Nerolac Impressions HD</p>
                              <p className="text-xs text-muted-foreground">Luxury Interior Emulsion</p>
                            </div>
                            <div className="p-3 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer bg-card hover:shadow-sm">
                              <p className="font-medium text-sm">Nerolac Excel Mica Marble</p>
                              <p className="text-xs text-muted-foreground">Exterior Protection</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Buttons hidden as per request */}
                      {/* <div className="mt-8 space-y-3">
                        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                          Add to My Palette
                        </Button>
                        <Button variant="outline" className="w-full border-primary/20 hover:bg-primary/5">
                          Find a Dealer
                        </Button>
                      </div> */}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>

          {!filteredColors.length && (
            <div className="text-center py-20 bg-muted/20 rounded-2xl border border-dashed border-border">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-1">No colors found</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                We couldn't find any colors matching "{searchQuery}". Try searching for something else like "Blue" or "2400".
              </p>
              <Button
                variant="link"
                onClick={() => setSearchQuery("")}
                className="mt-2 text-primary"
              >
                Clear Search
              </Button>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-24 text-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <Card className="border-border bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden relative">
              {/* Decorative blobs */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-purple-500/20 blur-3xl"></div>

              <CardContent className="p-10 relative z-10">
                <h2 className="text-3xl font-bold mb-4">
                  Still exploring?
                </h2>
                <p className="text-gray-300 max-w-2xl mx-auto mb-8">
                  Visit our official store to see these colors in person. Our experts can help you choose the perfect combination for your home.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 border-none font-bold">
                    Locate Store
                  </Button>
                  <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-bold" asChild>
                    <a href="tel:+917667825974">
                      Contact an Expert
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ColorCatalogue;

