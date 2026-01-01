import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { profile, locationIcon as LocationIcon } from "@/config/profile";

export function ProfileCard() {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="flex flex-col items-center text-center space-y-4">
      <Avatar className="w-28 h-28 border-4 border-primary/10 shadow-lg">
        <AvatarImage src={profile.avatar} alt={profile.name} />
        <AvatarFallback className="text-2xl font-semibold bg-gradient-to-br from-primary/20 to-primary/10">
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">{profile.name}</h1>
        <p className="text-muted-foreground font-medium">{profile.title}</p>
      </div>

      <Badge variant="secondary" className="font-medium">
        {profile.status}
      </Badge>

      <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
        {profile.bio}
      </p>

      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <LocationIcon className="w-4 h-4" />
        <span>{profile.location}</span>
      </div>
    </div>
  );
}
