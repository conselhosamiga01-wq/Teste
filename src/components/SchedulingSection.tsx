import React, { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format, isWeekend, isBefore, startOfDay, addHours, setHours, setMinutes, setSeconds, setMilliseconds } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { showSuccess, showError } from '@/utils/toast';
import { Clock, UserCheck } from 'lucide-react';

// Horários disponíveis (9h às 18h, intervalos de 1h)
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour < 18; hour++) {
    slots.push(format(addHours(startOfDay(new Date()), hour), 'HH:mm'));
  }
  return slots;
};

const timeSlots = generateTimeSlots();

// Slots fake agendados para prova social
const fakeBookedSlots = [
  { day: 'Terça', time: '19:00' }, // Nota: 19:00 está fora do horário de 9h-18h, mas mantendo a premissa do prompt
  { day: 'Quinta', time: '20:30' },
];

const SchedulingSection = () => {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleDaySelect = (day: Date | undefined) => {
    if (day && (isWeekend(day) || isBefore(day, startOfDay(new Date())))) {
      showError("Por favor, selecione um dia útil futuro.");
      setDate(undefined);
      setSelectedTime(null);
      return;
    }
    setDate(day);
    setSelectedTime(null);
  };

  const handleSchedule = () => {
    if (date && selectedTime) {
      const [hour, minute] = selectedTime.split(':').map(Number);
      let scheduledDateTime = setHours(date, hour);
      scheduledDateTime = setMinutes(scheduledDateTime, minute);
      scheduledDateTime = setSeconds(scheduledDateTime, 0);
      scheduledDateTime = setMilliseconds(scheduledDateTime, 0);

      const formattedDate = format(scheduledDateTime, 'dd/MM/yyyy', { locale: ptBR });
      const formattedTime = format(scheduledDateTime, 'HH:mm');
      
      showSuccess(`Agendamento confirmado para ${formattedDate} às ${formattedTime}. Verifique seu e-mail!`);
      setDate(undefined);
      setSelectedTime(null);
    } else {
      showError("Por favor, selecione uma data e um horário.");
    }
  };

  const isDayDisabled = (day: Date) => {
    return isWeekend(day) || isBefore(day, startOfDay(new Date()));
  };

  return (
    <section id="agendamento" className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-50">
          Agende Seu Momento de Apoio
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
          Atendimento disponível de segunda a sexta, das 9h às 18h.
        </p>

        <div className="flex flex-col lg:flex-row justify-center gap-8">
          {/* Coluna de Prova Social / Slots Agendados */}
          <Card className="lg:w-1/3 max-w-lg mx-auto lg:mx-0 p-6 shadow-xl border-verde-agua-300 dark:border-verde-agua-700">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold text-verde-agua-600 dark:text-verde-agua-400 flex items-center justify-center">
                <UserCheck className="w-5 h-5 mr-2" />
                Slots Agendados (Prova Social)
              </CardTitle>
            </CardHeader>
            <CardContent className="text-left space-y-3">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Estes horários foram recentemente reservados por outros clientes. Garanta o seu!
              </p>
              {fakeBookedSlots.map((slot, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-verde-agua-50 dark:bg-gray-800 rounded-lg border border-verde-agua-200 dark:border-verde-agua-800">
                  <span className="font-medium text-gray-800 dark:text-gray-200">{slot.day}</span>
                  <span className="flex items-center text-pessego-suave-600 dark:text-pessego-suave-400">
                    <Clock className="w-4 h-4 mr-1" />
                    {slot.time}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Coluna do Calendário e Horários */}
          <Card className="lg:w-2/3 max-w-2xl mx-auto lg:mx-0 p-6 shadow-xl border-pessego-suave-300 dark:border-pessego-suave-700 flex flex-col md:flex-row gap-6">
            <div className="md:w-1/2 flex flex-col items-center">
              <CardTitle className="text-2xl font-bold text-pessego-suave-600 dark:text-pessego-suave-400 mb-4">
                1. Selecione a Data
              </CardTitle>
              <Calendar
                mode="single"
                selected={date}
                onSelect={handleDaySelect}
                disabled={isDayDisabled}
                initialFocus
                locale={ptBR}
                className="rounded-xl border shadow-md p-4 bg-pessego-suave-50 dark:bg-gray-800"
              />
            </div>

            <div className="md:w-1/2">
              <CardTitle className="text-2xl font-bold text-verde-agua-600 dark:text-verde-agua-400 mb-4 text-center md:text-left">
                2. Escolha o Horário
              </CardTitle>
              <div className="grid grid-cols-3 gap-3 max-h-64 overflow-y-auto p-2 border rounded-lg bg-verde-agua-50 dark:bg-gray-800">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? 'default' : 'outline'}
                    onClick={() => setSelectedTime(time)}
                    disabled={!date}
                    className={selectedTime === time 
                      ? 'bg-verde-agua-500 hover:bg-verde-agua-600 text-white shadow-md' 
                      : 'border-verde-agua-300 text-verde-agua-700 hover:bg-verde-agua-100 dark:border-verde-agua-700 dark:text-verde-agua-300 dark:hover:bg-verde-agua-900'
                    }
                  >
                    {time}
                  </Button>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">
                  {date && selectedTime 
                    ? `Confirmar: ${format(date, 'EEEE, dd/MM', { locale: ptBR })} às ${selectedTime}`
                    : 'Selecione data e horário para confirmar.'
                  }
                </p>
                <Button 
                  onClick={handleSchedule} 
                  disabled={!date || !selectedTime}
                  className="w-full bg-pessego-suave-500 hover:bg-pessego-suave-600 text-white text-lg py-6 rounded-lg shadow-md"
                >
                  Confirmar Agendamento
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SchedulingSection;