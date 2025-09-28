function Title(props) {
  return (
    <h1 className="text-red-600 text-3xl text-center">{props.children + props.complemento}</h1>
  );
}

export default Title;
