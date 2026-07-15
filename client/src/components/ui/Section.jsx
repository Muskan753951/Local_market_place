const Section = ({ children, className = "" }) => {
  return (
    <section className={`py-20 sm:py-24 lg:py-28 ${className}`.trim()}>
      {children}
    </section>
  );
};

export default Section;