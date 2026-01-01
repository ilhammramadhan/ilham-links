import { Card, CardContent } from "@/components/ui/card";
import { ProfileCard } from "@/components/ProfileCard";
import { LinkButton } from "@/components/LinkButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { socialLinks } from "@/config/profile";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-muted/20">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <Card className="w-full max-w-md border-2 shadow-xl backdrop-blur-sm bg-card/80 relative">
        <CardContent className="pt-8 pb-6 px-6">
          {/* Theme Toggle */}
          <div className="absolute top-4 right-4">
            <ThemeToggle />
          </div>

          {/* Profile Section */}
          <ProfileCard />

          {/* Divider */}
          <div className="my-6 border-t border-border/50" />

          {/* Social Links */}
          <div className="space-y-3">
            {socialLinks.map((link) => (
              <LinkButton
                key={link.name}
                name={link.name}
                url={link.url}
                icon={link.icon}
                color={link.color}
              />
            ))}
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-muted-foreground mt-6">
            Built with React + shadcn/ui
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
