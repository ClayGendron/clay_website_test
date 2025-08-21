import Image from "next/image";

interface ProfileImageProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ProfileImage({ size = "md", className = "" }: ProfileImageProps) {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24", 
    lg: "w-32 h-32",
  };

  const profileImagePath = "/profile.jpg";
  
  return (
    <div className={`${sizeClasses[size]} ${className} mx-auto rounded-full overflow-hidden border-2 border-neutral-200 dark:border-neutral-700`}>
      <Image
        src={profileImagePath}
        alt="Clay Gendron's profile photo"
        width={size === "lg" ? 128 : size === "md" ? 96 : 64}
        height={size === "lg" ? 128 : size === "md" ? 96 : 64}
        className="w-full h-full object-cover"
        priority
      />
    </div>
  );
}