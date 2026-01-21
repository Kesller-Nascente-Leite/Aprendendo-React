// Aprendendo o basico
// interface ButtonProps {
//     text?: string;
// }

import { Widget } from "./components/Widget";

// function Button(props: ButtonProps) {
//     console.log(props);
//     return (
//         <button className="bg-violet-500 px-4 h-10 rounded text-violet-100 hover:bg-violet-700 transition-colors">{props.text ?? 'Default'}</button>
//     );
// }

// function App() {
//     return (
//         //<h1>Hello, World</h1>
//         <div className="flex gap-2">
//             <Button text="Enviar"/>
//             <Button text="OK"/>
//             <Button />
//         </div>
//     );
// }

// export default App

export function App() {
  return <Widget />;
}
