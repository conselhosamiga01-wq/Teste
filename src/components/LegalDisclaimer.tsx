import { AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const LegalDisclaimer = () => {
  return (
    <Card className="bg-pessego-suave-200 dark:bg-pessego-suave-900 border-l-4 border-pessego-suave-600 dark:border-pessego-suave-400 rounded-lg shadow-md p-4 md:p-6 max-w-4xl mx-auto mt-12">
      <CardContent className="p-0 flex items-start space-x-4">
        <AlertTriangle className="w-6 h-6 text-pessego-suave-700 dark:text-pessego-suave-300 mt-1 flex-shrink-0" />
        <div>
          <h3 className="text-lg font-bold text-pessego-suave-800 dark:text-pessego-suave-200 mb-1">
            Lembrete Legal Importante
          </h3>
          <p className="text-pessego-suave-700 dark:text-pessego-suave-300 text-base">
            Não sou psicóloga, psiquiatra ou profissional da saúde mental. Meu papel é ser uma amiga conselheira, oferecendo suporte empático e neutro. Em casos de crise ou necessidade de tratamento clínico, procure um profissional de saúde qualificado.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default LegalDisclaimer;