import { PROFILE } from "../data.js";

export default function Avatar({ className }) {
  return (
    <span className={className}>
      <img className="light-only" src={PROFILE.avatar.light} alt={PROFILE.name} />
      <img className="dark-only" src={PROFILE.avatar.dark} alt="" aria-hidden="true" />
    </span>
  );
}
