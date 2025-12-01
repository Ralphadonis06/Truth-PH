import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AlertTriangle, Search, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-hero text-white py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm mb-4">
              <AlertTriangle className="h-4 w-4 text-alert-red" />
              <span>A Critical Issue Facing Our Nation</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight">
              The Philippines' Misinformation & Fake News Problem
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              An in-depth analysis of how false information spreads in the digital age 
              and its impact on Philippine democracy, society, and public discourse.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button asChild size="lg" variant="secondary" className="font-semibold">
                <Link to="/issue">Explore the Issue</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20 text-white hover:text-white font-semibold">
                <Link to="/solutions">View Solutions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="p-6 text-center">
              <div className="text-4xl font-display font-bold text-accent mb-2">87%</div>
              <p className="text-sm text-muted-foreground">Filipinos use social media as primary news source</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl font-display font-bold text-accent mb-2">3rd</div>
              <p className="text-sm text-muted-foreground">Highest social media usage globally</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl font-display font-bold text-accent mb-2">60%</div>
              <p className="text-sm text-muted-foreground">Have encountered fake news online</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Overview Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Understanding the Crisis
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore the different dimensions of this complex issue affecting millions of Filipinos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Search className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">The Problem</h3>
                    <p className="text-muted-foreground">
                      Rapid spread of unverified information through social media platforms, 
                      affecting political decisions and public health responses.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <AlertTriangle className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">The Impact</h3>
                    <p className="text-muted-foreground">
                      Erosion of trust in institutions, polarization of society, and 
                      manipulation of public opinion during critical moments.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">Solutions</h3>
                    <p className="text-muted-foreground">
                      Multi-stakeholder approaches including media literacy education, 
                      platform accountability, and fact-checking initiatives.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">Your Role</h3>
                    <p className="text-muted-foreground">
                      Every citizen can contribute by verifying information before sharing, 
                      supporting credible news sources, and promoting digital literacy.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Join the Fight Against Misinformation
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Learn how to identify fake news, protect yourself from manipulation, 
            and contribute to a more informed society.
          </p>
          <Button asChild size="lg" variant="secondary" className="font-semibold">
            <Link to="/solutions">Discover What You Can Do</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
