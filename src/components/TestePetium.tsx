import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Check, Heart, Star } from 'lucide-react';

export function TestePetium() {
  return (
    <Card className="petium-card max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-red-500" />
          Teste PETIUM
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p>Sistema funcionando perfeitamente!</p>
          <div className="flex gap-2">
            <Button className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              Funcionando
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Excelente
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}