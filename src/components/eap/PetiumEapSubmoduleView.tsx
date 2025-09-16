import React from 'react';
import type { EapModule, EapSubmodule } from '../../data/eap-structure';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '../ui/breadcrumb';
import { Badge } from '../ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '../ui/card';
import { CheckCircle2, Sparkles } from 'lucide-react';

interface PetiumEapSubmoduleViewProps {
  module: EapModule;
  submodule: EapSubmodule;
}

export function PetiumEapSubmoduleView({ module, submodule }: PetiumEapSubmoduleViewProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink className="text-muted-foreground hover:text-foreground">
                {module.label}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{submodule.label}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="space-y-3">
          <Badge
            variant="outline"
            className="border-primary/30 bg-primary/5 text-primary text-xs font-semibold tracking-wide"
          >
            {module.label}
          </Badge>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold text-foreground md:text-4xl">
              {submodule.label}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              {submodule.description}
            </p>
          </div>
          <p className="text-sm text-muted-foreground md:text-base">
            {module.description}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {submodule.highlights.map((highlight) => {
          const Icon = highlight.icon;

          return (
            <Card key={highlight.title} className="border-muted/40 shadow-sm backdrop-blur">
              <CardContent className="flex flex-col gap-4 pt-6">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-primary/10 p-3 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <CardTitle className="text-base font-semibold">
                    {highlight.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-sm leading-relaxed">
                  {highlight.description}
                </CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-muted/40">
          <CardHeader className="flex flex-col gap-2 pb-2">
            <CardTitle className="text-lg font-semibold">Ações rápidas</CardTitle>
            <CardDescription>
              Atalhos recomendados para colocar o submódulo em funcionamento imediato.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {submodule.quickActions.map((action) => (
              <div key={action} className="flex items-start gap-3">
                <span className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-foreground">{action}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-muted/40">
          <CardHeader className="flex flex-col gap-2 pb-2">
            <CardTitle className="text-lg font-semibold">Boas práticas recomendadas</CardTitle>
            <CardDescription>
              Diretrizes para garantir consistência, segurança e qualidade no uso diário.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {submodule.bestPractices.map((practice) => (
              <div key={practice} className="flex items-start gap-3">
                <span className="mt-0.5 rounded-lg bg-muted p-2 text-muted-foreground">
                  <Sparkles className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">{practice}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
