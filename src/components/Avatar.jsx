// Shows the user's photo, or the first letter of their name
export default function Avatar({ user, className = "size-10" }) {
  if (user?.image) {
    return <img src={user.image} alt="" className={`${className} rounded-full object-cover`} />;
  }
  return (
    <span aria-hidden="true" className={`${className} flex items-center justify-center rounded-full bg-primary font-bold uppercase text-primary-foreground`}>
      {user?.name?.trim()?.[0] ?? "?"}
    </span>
  );
}