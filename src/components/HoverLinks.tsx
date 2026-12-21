import './styles/style.css';

interface HoverLinksProps {
  text: string;
  cursor?: boolean;
}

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
