import './styles/style.css';

interface HoverLinksProps {
  text: string;
  cursor?: boolean;
}

/**
 * Single-DOM-node kinetic slot-roll link label.
 * Uses CSS `attr(data-label)` on `::after` so copy-paste and assistive tech never read duplicate text.
 */
const HoverLinks = ({ text, cursor }: HoverLinksProps) => {
  return (
    <span className="hover-link" data-cursor={!cursor ? 'disable' : undefined}>
      <span className="hover-in" data-label={text}>
        {text}
      </span>
    </span>
  );
};

export default HoverLinks;
