const Spinner = ({ label = 'Cargando...' }) => {
  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <span>{label}</span>
    </div>
  );
};

export default Spinner;
