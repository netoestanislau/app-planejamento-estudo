import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StudyPlannerApp() {
  const [tasks, setTasks] = useState([]);
  const [subject, setSubject] = useState("");
  const [day, setDay] = useState("");
  const [hours, setHours] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [timer, setTimer] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("studyTasks");
    const theme = localStorage.getItem("darkMode");
    if (saved) setTasks(JSON.parse(saved));
    if (theme) setDarkMode(JSON.parse(theme));
  }, []);

  useEffect(() => {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => setTimer((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  const addTask = () => {
    if (!subject || !day || !hours) return;
    setTasks([...tasks, { subject, day, hours: Number(hours), done: false }]);
    setSubject("");
    setDay("");
    setHours("");
  };

  const toggleDone = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const weeklyHours = tasks.reduce((acc, t) => acc + t.hours, 0);

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100"} min-h-screen p-4`}>
      <h1 className="text-2xl font-bold mb-4 text-center">📚 Planejamento de Estudos</h1>

      <Button className="mb-4" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Modo Claro" : "🌙 Modo Escuro"}
      </Button>

      <Card className="mb-4">
        <CardContent className="p-4 space-y-2">
          <input className="w-full p-2 border rounded" placeholder="Disciplina" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <input className="w-full p-2 border rounded" placeholder="Dia da semana" value={day} onChange={(e) => setDay(e.target.value)} />
          <input className="w-full p-2 border rounded" type="number" placeholder="Horas" value={hours} onChange={(e) => setHours(e.target.value)} />
          <Button className="w-full" onClick={addTask}>Adicionar</Button>
        </CardContent>
      </Card>

      <h2 className="font-semibold mb-2">⏱️ Cronômetro: {timer}s</h2>
      <div className="flex gap-2 mb-4">
        <Button onClick={() => setRunning(true)}>Iniciar</Button>
        <Button onClick={() => setRunning(false)}>Parar</Button>
        <Button onClick={() => setTimer(0)}>Resetar</Button>
      </div>

      <h2 className="font-semibold mb-2">📊 Total semanal: {weeklyHours}h</h2>

      <div className="space-y-2">
        {tasks.map((task, index) => (
          <Card key={index} className={task.done ? "opacity-50" : ""}>
            <CardContent className="p-3 flex justify-between items-center">
              <div>
                <p><strong>{task.subject}</strong> — {task.day}</p>
                <p>{task.hours}h</p>
              </div>
              <Button onClick={() => toggleDone(index)}>
                {task.done ? "↩️" : "✅"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
/* 🔧 PRÓXIMOS UPGRADES PLANEJADOS (estrutura preparada)

1️⃣ Calendário semanal/mensal
- Integração futura com biblioteca de calendário (FullCalendar)
- Visualização por dia, semana e mês

2️⃣ Notificações
- Uso de Notification API + Service Workers (PWA)
- Lembretes de horário de estudo

3️⃣ Gráficos de desempenho
- Integração com Recharts
- Horas por disciplina / semana

4️⃣ Metas diárias e mensais
- Campos de meta
- Barra de progresso

5️⃣ Exportação
- PDF: jsPDF
- Excel: SheetJS

6️⃣ Sugestões automáticas
- Algoritmo simples baseado em:
  - Disciplinas menos estudadas
  - Metas não atingidas

7️⃣ APK Android
- Capacitor
- Build Android Studio

*/