import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Book, Music, Coffee } from "lucide-react";

const Profile = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <Badge className="mb-4 bg-primary text-primary-foreground">About</Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Website Owners' Profile
          </h1>
          <p className="text-lg text-muted-foreground">
            Meet the team behind this research and advocacy project
          </p>
        </div>

        {/* Team Introduction */}
        <Card className="p-8 mb-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <h2 className="text-2xl font-display font-bold mb-4">Our Mission</h2>
          <p className="text-foreground/90 leading-relaxed mb-4">
            We are a group of concerned students committed to raising awareness about the critical 
            issue of misinformation in the Philippines. Through this project, we aim to educate our 
            fellow citizens about the dangers of fake news and empower them with the tools to become 
            more discerning consumers of information.
          </p>
          <p className="text-foreground/90 leading-relaxed">
            This website is part of our GEN 002 P3 academic project, but our commitment to truth 
            and media literacy extends beyond the classroom. We believe that every Filipino has a 
            role to play in creating a more informed and resilient society.
          </p>
        </Card>

        {/* Team Members */}
        <div className="mb-8">
          <h2 className="text-3xl font-display font-bold mb-6">Team Members</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Member 1 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-primary mb-3">
                  JE
                </div>
                <h3 className="text-xl font-display font-bold">Jordan M. Escaño</h3>
                <p className="text-sm text-muted-foreground">Research Lead</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Leads the research efforts and ensures all information is accurately sourced and fact-checked.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Morning meditation and journaling</li>
                  <li>• Weekend hiking trips</li>
                  <li>• Digital detox every Sunday</li>
                </ul>
              </div>
            </Card>

            {/* Member 2 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-accent mb-3">
                  JD
                </div>
                <h3 className="text-xl font-display font-bold">Jessie C. Doria</h3>
                <p className="text-sm text-muted-foreground">Content Writer</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Crafts compelling narratives that make complex issues accessible to diverse audiences.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Playing sports with friends</li>
                  <li>• Reading fiction novels</li>
                  <li>• Cooking healthy meals</li>
                </ul>
              </div>
            </Card>

            {/* Member 3 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-primary mb-3">
                  JB
                </div>
                <h3 className="text-xl font-display font-bold">Justine Nicole D. Bueza</h3>
                <p className="text-sm text-muted-foreground">Web Designer</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Brings creative vision to the project, designing an intuitive and engaging user experience.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Yoga and stretching routines</li>
                  <li>• Art therapy and sketching</li>
                  <li>• Limiting social media to 1 hour daily</li>
                </ul>
              </div>
            </Card>

            {/* Member 4 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-accent mb-3">
                  RD
                </div>
                <h3 className="text-xl font-display font-bold">Ryzza Dane A. Decena</h3>
                <p className="text-sm text-muted-foreground">Data Analyst</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Analyzes trends and statistics related to misinformation, providing data-driven insights.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Evening walks around campus</li>
                  <li>• Playing music instruments</li>
                  <li>• Weekly video calls with family</li>
                </ul>
              </div>
            </Card>

            {/* Member 5 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-primary mb-3">
                  RA
                </div>
                <h3 className="text-xl font-display font-bold">Ralph Laurence S. Adonis</h3>
                <p className="text-sm text-muted-foreground">Social Media Specialist</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Manages outreach and engagement strategies to amplify the project's message across platforms.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Photography walks in nature</li>
                  <li>• Mindfulness exercises</li>
                  <li>• Cooking and trying new recipes</li>
                </ul>
              </div>
            </Card>

            {/* Member 6 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-accent mb-3">
                  JZ
                </div>
                <h3 className="text-xl font-display font-bold">Jamela B. Zuñiga</h3>
                <p className="text-sm text-muted-foreground">Fact-Checker</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Verifies the accuracy of all claims and sources to maintain the integrity of our research.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Reading non-fiction books</li>
                  <li>• Attending local community events</li>
                  <li>• Practicing gratitude journaling</li>
                </ul>
              </div>
            </Card>

            {/* Member 7 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-primary mb-3">
                  MD
                </div>
                <h3 className="text-xl font-display font-bold">Marc Ezekiel B. Dela Cruz</h3>
                <p className="text-sm text-muted-foreground">Technical Developer</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Implements the technical infrastructure and ensures the website runs smoothly and efficiently.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Gaming sessions with friends</li>
                  <li>• Cycling around the neighborhood</li>
                  <li>• Learning new coding skills</li>
                </ul>
              </div>
            </Card>

            {/* Member 8 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-accent mb-3">
                  RV
                </div>
                <h3 className="text-xl font-display font-bold">Rean C. Vinluan</h3>
                <p className="text-sm text-muted-foreground">Communications Coordinator</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Coordinates team communications and ensures smooth collaboration across all project phases.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Watching documentaries</li>
                  <li>• Volunteering at local organizations</li>
                  <li>• Practicing deep breathing exercises</li>
                </ul>
              </div>
            </Card>

            {/* Member 9 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-primary mb-3">
                  AF
                </div>
                <h3 className="text-xl font-display font-bold">Airene H. Fernandez</h3>
                <p className="text-sm text-muted-foreground">Media Relations</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Builds relationships with media outlets and handles press inquiries about the project.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Attending cultural events</li>
                  <li>• Practicing calligraphy</li>
                  <li>• Taking afternoon tea breaks</li>
                </ul>
              </div>
            </Card>

            {/* Member 10 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-accent mb-3">
                  TB
                </div>
                <h3 className="text-xl font-display font-bold">Trixie Nathalie Justine A. Bustillo</h3>
                <p className="text-sm text-muted-foreground">Education Outreach</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Develops educational materials and workshops to spread media literacy awareness.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Dancing and Zumba classes</li>
                  <li>• Gardening and plant care</li>
                  <li>• Watching feel-good movies</li>
                </ul>
              </div>
            </Card>

            {/* Member 11 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-3xl font-display font-bold text-primary mb-3">
                  JV
                </div>
                <h3 className="text-xl font-display font-bold">Jhianne Lara Dc Viliran</h3>
                <p className="text-sm text-muted-foreground">Project Manager</p>
              </div>
              <p className="text-sm text-foreground/80 mb-4">
                Oversees project timelines, coordinates team activities, and ensures all objectives are met.
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="h-4 w-4 text-accent" />
                  Self-Care Practices:
                </h4>
                <ul className="text-sm text-foreground/80 space-y-1 ml-6">
                  <li>• Practicing pilates</li>
                  <li>• Attending book club meetings</li>
                  <li>• Scheduling regular self-reflection time</li>
                </ul>
              </div>
            </Card>
          </div>
        </div>

        {/* Self-Care Philosophy */}
        <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-accent/10 rounded-lg">
              <Heart className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold mb-2">Why Self-Care Matters</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                In today's hyperconnected world, taking care of our mental and emotional well-being 
                is more important than ever. Constant exposure to negative news and misinformation 
                can be overwhelming and stressful.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Each team member practices self-care in their own way, but we all believe in the 
                importance of disconnecting from digital devices, spending time in nature, pursuing 
                creative hobbies, and maintaining strong social connections. <strong>Taking care of 
                yourself is not selfish—it's essential for staying informed, engaged, and effective 
                in creating positive change.</strong>
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center gap-3 p-4 bg-background rounded-lg">
              <Book className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Continuous Learning</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-background rounded-lg">
              <Music className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Creative Expression</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-background rounded-lg">
              <Coffee className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Mindful Breaks</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
