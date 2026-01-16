import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StudyPlannerApp() {
  const [tasks, setTasks] = useState([]);
  const [subject, setSubject] = useState("");
  const [day, setDay] = useState("");
  const [hours, setHours] = useState("");

  const addTask = () => {
    if (!subject || !day || !hours) return;
    setTasks([...tasks, { subject, day, hours }]);
    setSubject("");
    setDay("");
    setHours("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">📚 Planejamento de Estudos</h1>

      <Card className="mb-4">
        <CardContent className="p-4 space-y-2">
          <input
            className="w-full p-2 border rounded"
            placeholder="Disciplina"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <input
            className="w-full p-2 border rounded"
            placeholder="Dia da semana"
            value={day}
            onChange={(e) => setDay(e.target.value)}
          />
          <input
            className="w-full p-2 border rounded"
            placeholder="Horas de estudo"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
          <Button className="w-full" onClick={addTask}>Adicionar</Button>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {tasks.map((task, index) => (
          <Card key={index}>
            <CardContent className="p-3">
              <p><strong>Disciplina:</strong> {task.subject}</p>
              <p><strong>Dia:</strong> {task.day}</p>
              <p><strong>Horas:</strong> {task.hours}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
