import './App.css';
import Container from 'react-bootstrap/Container';
import InvoiceForm from './components/invoiceForm';
import "bootstrap/dist/css/bootstrap.min.css";



function App() {
  return (
    <div className="App">
      <Container>
        <InvoiceForm/>
     </Container>
    </div>
  );
}

export default App;
