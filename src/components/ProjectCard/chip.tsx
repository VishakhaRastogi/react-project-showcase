import "./style.css";

type ChipProps = {
  title: string;
};

export default function Chip(props: ChipProps) {
  const { title } = props;
  return (
    <>
      <div id="chip">{title}</div>
    </>
  );
}
