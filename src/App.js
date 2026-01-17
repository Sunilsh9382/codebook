import Allroutes from './routes/Allroutes';
import { Header ,Footer } from './components';

function App() {
  return (
    <main className="bg-white dark:bg-gray-800">
      <Header/>
      <Allroutes/>
      <Footer/>
    </main>
  );
}

export default App;
