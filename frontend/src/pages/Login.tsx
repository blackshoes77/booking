import Form from "../components/Form";
import Card from "../components/Card";
import Footer from "../components/Footer";

export default function Login() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
        <div className="flex flex-row">
          <div className="w-1/2 bg-red-300">
            <Card />
          </div>
          <div className="w-1/2 h-screen">
            <Form />
          </div>
        </div>
        <Footer />
    </div>
  );
}