import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { 
  CheckCircle,
  Star,
  Sparkles,
  Users,
  Calendar,
  BarChart3,
  MessageSquare,
  Package,
  Building2,
  Code,
  GraduationCap
} from 'lucide-react'

const Planos = () => {
  const plans = [
    {
      name: "Plano Gratuito",
      price: "R$ 0,00",
      period: "/mês",
      description: "Experimente nossa plataforma sem custo",
      popular: false,
      features: [
        "1 profissional",
        "50 agendamentos/mês",
        "Suporte básico por email"
      ],
      stats: {
        users: 1,
        appointments: 50,
        clients: 100
      },
      buttonText: "Escolher Plano",
      buttonVariant: "outline"
    },
    {
      name: "Plano Básico",
      price: "R$ 49,90",
      period: "/mês",
      description: "Ideal para pequenos salões que estão começando",
      popular: true,
      features: [
        "Até 3 profissionais",
        "Agendamentos ilimitados",
        "Suporte básico",
        "Relatórios simples"
      ],
      stats: {
        users: 3,
        appointments: 1000,
        clients: 500
      },
      buttonText: "Escolher Plano",
      buttonVariant: "default"
    },
    {
      name: "Plano Profissional",
      price: "R$ 119,90",
      period: "/mês",
      description: "Para salões em crescimento com mais recursos",
      popular: true,
      features: [
        "Até 10 profissionais",
        "Agendamentos ilimitados",
        "Suporte prioritário",
        "Relatórios avançados",
        "WhatsApp integrado",
        "Gestão de estoque"
      ],
      stats: {
        users: 10,
        appointments: 5000,
        clients: 2000
      },
      buttonText: "Escolher Plano",
      buttonVariant: "default"
    },
    {
      name: "Plano Premium",
      price: "R$ 269,90",
      period: "/mês",
      description: "Solução completa para salões estabelecidos",
      popular: false,
      features: [
        "Até 25 profissionais",
        "Agendamentos ilimitados",
        "Suporte premium 24/7",
        "Relatórios completos",
        "WhatsApp Business",
        "Gestão completa",
        "Multi-unidades",
        "API personalizada"
      ],
      stats: {
        users: 25,
        appointments: 15000,
        clients: 10000
      },
      buttonText: "Escolher Plano",
      buttonVariant: "default"
    },
    {
      name: "Plano Enterprise",
      price: "R$ 479,90",
      period: "/mês",
      description: "Para grandes redes de salões e franchises",
      popular: false,
      features: [
        "Profissionais ilimitados",
        "Agendamentos ilimitados",
        "Suporte dedicado",
        "Relatórios personalizados",
        "Integração completa",
        "Gestão multi-unidades",
        "API completa",
        "Treinamento personalizado"
      ],
      stats: {
        users: "Ilimitado",
        appointments: "Ilimitado",
        clients: "Ilimitado"
      },
      buttonText: "Escolher Plano",
      buttonVariant: "default"
    }
  ]

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Escolha seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">Plano</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Selecione o plano ideal para seu salão de beleza
            </p>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative border-2 hover:shadow-2xl transition-all duration-300 ${
                plan.popular ? 'border-orange-500 shadow-xl scale-105' : 'border-gray-200 hover:border-orange-300'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      Mais Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="grid grid-cols-1 gap-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Usuários:</span>
                        <span className="font-semibold">{plan.stats.users}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Agendamentos:</span>
                        <span className="font-semibold">{plan.stats.appointments}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Clientes:</span>
                        <span className="font-semibold">{plan.stats.clients}</span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white' 
                        : plan.buttonVariant === 'outline' 
                          ? 'border-green-500 text-green-600 hover:bg-green-50'
                          : 'bg-gray-900 hover:bg-gray-800 text-white'
                    }`}
                    variant={plan.popular ? 'default' : plan.buttonVariant}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="text-center mt-16">
            <p className="text-gray-600 mb-8">
              Todos os planos incluem suporte técnico e atualizações gratuitas
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="flex flex-col items-center">
                <div className="bg-green-100 p-3 rounded-full mb-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Suporte 24/7</h4>
                <p className="text-sm text-gray-600">Ajuda sempre que precisar</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="bg-blue-100 p-3 rounded-full mb-3">
                  <Sparkles className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Sem Taxa de Setup</h4>
                <p className="text-sm text-gray-600">Comece sem custos extras</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="bg-purple-100 p-3 rounded-full mb-3">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Cancele a Qualquer Momento</h4>
                <p className="text-sm text-gray-600">Flexibilidade total</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Planos

