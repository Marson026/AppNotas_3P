import { Component } from 'react'; //Importa la clase Component desde React
//crea un componente de clase llamado AppErrorBoundary
class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }
//AppErrorBoundary actualice su estado automáticamente cuando un componente hijo produce un error.
  static getDerivedStateFromError(error) { //Obtener un nuevo estado a partir del error ocurrido
    return {
      hasError: true,
      errorMessage: error?.message || 'Ocurrio un error inesperado.',
      //El operador ?. intenta obtener el mensaje solamente si el objeto error existe, evitando un nuevo fallo.
    };
  }
//metodo que React ejecuta después de capturar un error. Se utiliza para registrar información técnica y ayudar a encontrar dónde ocurrió el problema.
  componentDidCatch(error, errorInfo) {
    console.error('Error capturado por AppErrorBoundary:', error, errorInfo);
  }
//Su propósito es limpiar el estado de error para intentar mostrar nuevamente los componentes normales.
  handleReset = () => {
    this.setState({
      hasError: false,
      errorMessage: '',
    });
  };
  //El metodo render decide qué debe mostrar AppErrorBoundary. Si hasError es verdadero, presenta una pantalla alternativa con un mensaje general, el detalle del error y dos opciones: intentar nuevamente o volver al inicio. Si no existe ningún error, devuelve this.props.children, que representa la aplicación normal.
  render() {
    if (this.state.hasError) {
      return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
          <div className="error-message" style={{ textAlign: 'center' }}>
            <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
              Algo salio mal en la aplicacion.
            </p>
            <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>{this.state.errorMessage}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={this.handleReset}>
                Intentar de nuevo
              </button>
              <a href="/" className="btn btn-secondary">
                Volver al inicio
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;
