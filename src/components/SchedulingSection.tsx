import React, { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format, isWeekend, isBefore, startOfDay, addHours } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { showSuccess, showError } from '@/utils/toast';

// Horários disponíveis (9h às 18h, intervalos de 1h)
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour < 18; hour++) {
    slots.push(format(addHours(startOfDay(new Date()), hour), 'HH:mm'));
  }
  return slots;
};

const timeSlots = generateTimeSlots();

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
      const formattedDate = format(date, 'dd/MM/yyyy', { locale: ptBR });
      showSuccess(`Agendamento confirmado para ${formattedDate} às ${selectedTime}. Verifique seu e-mail!`);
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
          Escolha o dia e horário que melhor se encaixam na sua rotina. Atendimento disponível de segunda a sexta, das 9h às 18h.
        </p>

        <div className="flex flex-col lg:flex-row justify-center gap-8">
          {/* Coluna do Calendário */}
          <Card className="lg:w-1/2 max-w-lg mx-auto lg:mx-0 p-6 shadow-xl border-pessego-suave-300 dark:border-pessego-suave-700">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold text-pessego-suave-600 dark:text-pessego-suave-400">
                1. Selecione a Data
              </CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={handleDaySelect}
                disabled={isDayDisabled}
                initialFocus
                locale={ptBR}
                className="rounded-xl border shadow-md p-4 bg-pessego-suave-50 dark:bg-gray-800"
              />
            </CardContent>
          </Card>

          {/* Coluna de Horários e Confirmação */}
          <Card className="lg:w-1/2 max-w-lg mx-auto lg:mx-0 p-6 shadow-xl border-verde-agua-300 dark:border-verde-agua-700">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold text-verde-agua-600 dark:text-verde-agua-400">
                2. Escolha o Horário
              </CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SchedulingSection;