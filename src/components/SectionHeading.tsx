export const SectionHeading = ({
  index,
  title,
}: {
  index: string;
  title: string;
}) => (
  <div className="mb-14 border-t border-line pt-5 sm:mb-20">
    <p className="label mb-4" aria-hidden="true">
      {index}
    </p>
    <h2 className="display max-w-4xl text-balance text-[clamp(2.5rem,7vw,5.5rem)]">
      {title}
    </h2>
  </div>
);
