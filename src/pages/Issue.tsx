import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TrendingUp, Users, Smartphone, Globe, MessageSquare, Target } from "lucide-react";

const Issue = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground">Analysis</Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            The Issue: Misinformation in the Philippines
          </h1>
          <p className="text-lg text-muted-foreground">
            A comprehensive analysis of how fake news spreads and affects Philippine society
          </p>
        </div>

        {/* Introduction */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-display font-bold mb-4">Overview</h2>
          <p className="text-foreground/90 mb-4 leading-relaxed">
            The Philippines faces a critical challenge in the digital age: the rapid spread of misinformation 
            and fake news across social media platforms. As one of the world's most active social media users, 
            Filipinos are particularly vulnerable to the manipulation of information, which has profound 
            implications for democracy, public health, and social cohesion.
          </p>
          <p className="text-foreground/90 leading-relaxed">
            This issue gained international attention during the 2016 presidential elections and was further 
            highlighted during the COVID-19 pandemic, when false health information spread rapidly through 
            social networks, undermining public health efforts.
          </p>
        </Card>

        {/* Contributing Factors */}
        <div className="mb-8">
          <h2 className="text-3xl font-display font-bold mb-6">Contributing Factors</h2>
          <div className="space-y-4">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Smartphone className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-display font-bold mb-2">High Social Media Usage</h3>
                  <ul className="space-y-2 text-foreground/80">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Filipinos spend an average of <strong>10 hours daily</strong> on the internet</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Facebook remains the primary platform for news consumption</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Social media algorithms prioritize engagement over accuracy</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-display font-bold mb-2">Limited Media Literacy</h3>
                  <ul className="space-y-2 text-foreground/80">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Many users lack training in identifying credible sources</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Emotional content spreads faster than fact-checked information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Confirmation bias leads to selective sharing and belief</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-display font-bold mb-2">Coordinated Disinformation</h3>
                  <ul className="space-y-2 text-foreground/80">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Organized "troll farms" and bot networks amplify false narratives</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Political actors weaponize social media for manipulation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>False content designed to appear as legitimate news</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Globe className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-display font-bold mb-2">Trust Deficit in Institutions</h3>
                  <ul className="space-y-2 text-foreground/80">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Declining trust in traditional media and government sources</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>People rely more on peer networks than official channels</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-accent">•</span>
                      <span>Historical context of media manipulation breeds skepticism</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Different Viewpoints */}
        <div className="mb-8">
          <h2 className="text-3xl font-display font-bold mb-6">Different Perspectives</h2>
          
          <div className="space-y-6">
            <Card className="p-6 border-l-4 border-l-primary">
              <h3 className="text-xl font-display font-bold mb-3">Technology Platforms' View</h3>
              <p className="text-foreground/80 mb-3">
                Social media companies argue they are neutral platforms, not publishers, and that content 
                moderation must balance free speech with safety. They emphasize:
              </p>
              <ul className="space-y-2 text-foreground/80 ml-4">
                <li>• Investment in AI and human moderators to detect false content</li>
                <li>• Challenges of moderating content in multiple Filipino languages</li>
                <li>• Concerns about being arbiters of truth in political discourse</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-accent">
              <h3 className="text-xl font-display font-bold mb-3">Journalists and Fact-Checkers' View</h3>
              <p className="text-foreground/80 mb-3">
                Media professionals stress the urgent need for action, highlighting:
              </p>
              <ul className="space-y-2 text-foreground/80 ml-4">
                <li>• Organized disinformation campaigns targeting journalists and media outlets</li>
                <li>• Need for stronger platform accountability and transparency</li>
                <li>• Importance of supporting independent journalism and fact-checking initiatives</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-primary">
              <h3 className="text-xl font-display font-bold mb-3">Government Perspective</h3>
              <p className="text-foreground/80 mb-3">
                Government officials emphasize the need for regulation while civil society raises concerns:
              </p>
              <ul className="space-y-2 text-foreground/80 ml-4">
                <li>• Proposed legislation to penalize fake news spreaders</li>
                <li>• Concerns about potential censorship and freedom of expression violations</li>
                <li>• Balance between protecting citizens and preserving democratic values</li>
              </ul>
            </Card>

            <Card className="p-6 border-l-4 border-l-accent">
              <h3 className="text-xl font-display font-bold mb-3">Academic Researchers' View</h3>
              <p className="text-foreground/80 mb-3">
                Scholars study the phenomenon and recommend systemic solutions:
              </p>
              <ul className="space-y-2 text-foreground/80 ml-4">
                <li>• Media literacy education must be integrated into school curricula</li>
                <li>• Psychological factors that make people susceptible to misinformation</li>
                <li>• Need for interdisciplinary approaches combining technology, education, and policy</li>
              </ul>
            </Card>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Impact */}
        <div>
          <h2 className="text-3xl font-display font-bold mb-6">Impact on Philippine Society</h2>
          
          <Card className="p-6 bg-accent/5 border-accent/20">
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  Political Sphere
                </h4>
                <p className="text-foreground/80">
                  False narratives influence voting behavior, undermine electoral integrity, and 
                  polarize political discourse, making constructive dialogue increasingly difficult.
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-accent" />
                  Public Health
                </h4>
                <p className="text-foreground/80">
                  During the pandemic, vaccine hesitancy fueled by misinformation led to lower 
                  immunization rates and prolonged public health risks.
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  Social Cohesion
                </h4>
                <p className="text-foreground/80">
                  Fake news creates divisions within families and communities, erodes trust between 
                  citizens, and hampers collective action on important issues.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Issue;
