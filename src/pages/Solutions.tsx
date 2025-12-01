import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Shield, Users, CheckCircle2, BookOpen, AlertCircle } from "lucide-react";

const Solutions = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <Badge className="mb-4 bg-primary text-primary-foreground">Recommendations</Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Solutions & Recommendations
          </h1>
          <p className="text-lg text-muted-foreground">
            Multi-stakeholder approaches to combat misinformation and build a more informed society
          </p>
        </div>

        {/* Introduction */}
        <Card className="p-8 mb-8 bg-primary/5 border-primary/20">
          <p className="text-foreground/90 leading-relaxed">
            Addressing the misinformation crisis requires coordinated efforts from government, 
            technology platforms, media organizations, educational institutions, and individual citizens. 
            No single solution will solve this complex problem, but together, these recommendations 
            can significantly reduce the spread and impact of fake news.
          </p>
        </Card>

        {/* Solutions */}
        <div className="space-y-8">
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <GraduationCap className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-3xl font-display font-bold">1. Media Literacy Education</h2>
            </div>
            
            <Card className="p-6 mb-4">
              <h3 className="text-xl font-bold mb-3">Key Initiatives:</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Integrate into School Curriculum</p>
                    <p className="text-sm text-muted-foreground">
                      Add media literacy and critical thinking modules to K-12 education, teaching 
                      students how to evaluate sources, identify bias, and verify information.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Public Awareness Campaigns</p>
                    <p className="text-sm text-muted-foreground">
                      Launch nationwide campaigns teaching citizens how to spot fake news, including 
                      TV programs, social media content, and community workshops.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Digital Skills Training</p>
                    <p className="text-sm text-muted-foreground">
                      Provide training programs for adults, especially seniors and vulnerable groups, 
                      on safe internet use and information verification.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Platform Accountability */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Shield className="h-7 w-7 text-accent" />
              </div>
              <h2 className="text-3xl font-display font-bold">2. Platform Accountability</h2>
            </div>
            
            <Card className="p-6 mb-4">
              <h3 className="text-xl font-bold mb-3">Recommended Actions:</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Transparent Content Moderation</p>
                    <p className="text-sm text-muted-foreground">
                      Platforms must disclose their algorithms and content moderation policies, with 
                      regular transparency reports on actions taken against misinformation.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Strengthen Fact-Checking Partnerships</p>
                    <p className="text-sm text-muted-foreground">
                      Collaborate with local fact-checking organizations to verify viral content and 
                      add warning labels to disputed information.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Reduce Algorithmic Amplification</p>
                    <p className="text-sm text-muted-foreground">
                      Modify algorithms to prioritize credible sources and reduce the viral spread 
                      of unverified content, especially during critical periods.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Account Verification and Bot Detection</p>
                    <p className="text-sm text-muted-foreground">
                      Implement stricter verification processes and deploy advanced tools to detect 
                      and remove bot accounts and coordinated inauthentic behavior.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Strengthen Journalism */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <BookOpen className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-3xl font-display font-bold">3. Support Quality Journalism</h2>
            </div>
            
            <Card className="p-6 mb-4">
              <h3 className="text-xl font-bold mb-3">Strategic Priorities:</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Fund Independent Fact-Checking</p>
                    <p className="text-sm text-muted-foreground">
                      Provide grants and resources to expand fact-checking organizations and 
                      investigative journalism units focused on verification.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Protect Press Freedom</p>
                    <p className="text-sm text-muted-foreground">
                      Ensure legal protections for journalists and whistleblowers, and address online 
                      harassment targeting media professionals.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Local News Support</p>
                    <p className="text-sm text-muted-foreground">
                      Strengthen community journalism through training, equipment, and sustainable 
                      funding models to counter information deserts.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Individual Action */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Users className="h-7 w-7 text-accent" />
              </div>
              <h2 className="text-3xl font-display font-bold">4. Individual Responsibility</h2>
            </div>
            
            <Card className="p-6 mb-4">
              <h3 className="text-xl font-bold mb-3">What You Can Do:</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Verify Before Sharing</p>
                    <p className="text-sm text-muted-foreground">
                      Check multiple credible sources before sharing information. Ask: Who created 
                      this? What's the evidence? Does this make me emotional?
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Use Fact-Checking Tools</p>
                    <p className="text-sm text-muted-foreground">
                      Utilize resources like Vera Files, Rappler's fact-check, and Google Reverse 
                      Image Search to verify suspicious content.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Speak Up</p>
                    <p className="text-sm text-muted-foreground">
                      Politely correct misinformation when you see it, and encourage friends and 
                      family to think critically about what they share.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Support Quality News</p>
                    <p className="text-sm text-muted-foreground">
                      Subscribe to or donate to credible news organizations. Quality journalism 
                      needs financial support to survive.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <Card className="p-8 mt-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <div className="flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-display font-bold mb-2">The Path Forward</h3>
              <p className="text-foreground/80 mb-4">
                Combating misinformation is not just the responsibility of government or tech companies—it 
                requires all of us to be more vigilant, critical, and responsible digital citizens. The 
                solutions outlined here represent a starting point for creating a healthier information 
                ecosystem in the Philippines.
              </p>
              <p className="text-foreground/80">
                <strong>Together, we can build a society where truth prevails over falsehood, and where 
                informed citizens make decisions based on facts, not fiction.</strong>
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Solutions;
