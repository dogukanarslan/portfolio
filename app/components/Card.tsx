interface Props {
  title: string;
  children: React.ReactNode;
}

export const Card = (props: Props) => {
  const { title, children } = props;

  return (
    <section className="card">
      <h2 className="card-title">{title}</h2>
      <div className="card-body">{children}</div>
    </section>
  );
};
