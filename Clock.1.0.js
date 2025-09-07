function Base(props) {
  const val = props.val;
  const marg = "12px"
  const size = "6px"
  const weigth = "30"
  const ident = props.ident;
  
  return (
    <h1 className={`flex flex-col justify-center items-center p-2 text-gray-50 w-3`} style={{margin: marg}}>
      {val}
      <p style={{fontSize: size, fontWeight: weigth}} className="m-1">
        {ident}
      </p>
    </h1>
  );
}
function App() {
  const [day, setDay] = React.useState("");
  const [hour, setHour] = React.useState("00");
  const [minute, setMinute] = React.useState("00");
  const [second, setSecond] = React.useState("00");
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  React.useEffect(() => {
    const Timer = setInterval(() => {
      const now = new Date();
      
      setSecond((s) => {
        let a = now.getSeconds()
        s = (a < 10) ? "0"+a : a
        return s;
      });
     
      setMinute((m) => {
        let a = now.getMinutes()
        m = (a < 10) ? "0"+a : a
        return m;
      });
      
      setHour((h) => {
        let a = now.getHours()
        h = (a < 10) ? "0"+a : a
        return h;
      
      });
      
      setDay((d) => {
        let a = now.getDay();
        d = days[a];
        return d;
      });
      
    }, 1000)
    
    return () => clearInterval(Timer);
  }, [])
  
  return(
    <div className="h-screen bg-gradient-to-r from-blue-600 to-pink-500 flex flex-col justify-center items-center p-3">
      <section className="flex flex-row items-center w-full bg-gray-700 p-4 rounded text-white h-24 justify-center">
        <Base val={day} ident="Day"/>
        <Base val=":"/>
        <Base val={hour} ident="Hour"/>
        <Base val=":" />
        <Base val={minute} ident="Minute"/>
        <Base val=":" />
        <Base val={second} ident="Second"/>
      </section>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")). render(<App />);