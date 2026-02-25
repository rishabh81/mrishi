interface Props {
  label: string;
  sub?: string;
  className?: string;
}

const SectionTitle = ({ label, sub, className = "" }: Props) => (
  <div className={`mb-12 md:mb-16 ${className}`}>
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
      {label}
    </h2>
    {sub && (
      <p className="mt-4 text-lg text-muted-foreground max-w-2xl">{sub}</p>
    )}
    <div className="mt-4 h-1 w-16 rounded-full gradient-accent" />
  </div>
);

export default SectionTitle;
