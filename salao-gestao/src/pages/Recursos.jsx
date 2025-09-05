import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { 
  Calendar, 
  Users, 
  BarChart3, 
  Smartphone, 
  CreditCard,
  ArrowRight,
  CheckCircle,
  Sparkles
} from 'lucide-react'

const Recursos = () => {
  const features = [
    {
      icon: Calendar,
      title: "Agendamento Online",
      description: "Sistema completo de agendamentos com calendário integrado",
      details: [
        "Agendamento 24/7 pelo site",
        "Confirmação automática por SMS/WhatsApp",
        "Lembretes personalizados",
        "Reagendamento fácil",
        "Bloqueio de horários"
      ]
    },
    {
      icon: Users,
      title: "Gestão de Clientes",
      description: "Controle completo da base de clientes com histórico",
      details: [
        "Cadastro completo de clientes",
        "Histórico de atendimentos",
        "Preferências e observações",
        "Aniversários e datas especiais",
        "Programa de fidelidade"
      ]
    },
    {
      icon: BarChart3,
      title: "Relatórios e Analytics",
      description: "Dashboards e relatórios detalhados do seu negócio",
      details: [
        "Relatórios de faturamento",
        "Análise de performance",
        "Controle de comissões",
        "Relatórios de clientes",
        "Métricas de crescimento"
      ]
    },
    {
      icon: Smartphone,
      title: "App Mobile",
      description: "Aplicativo para seus clientes agendarem pelo celular",
      details: [
        "App nativo iOS e Android",
        "Agendamento pelo celular",
        "Notificações push",
        "Avaliações e feedback",
        "Programa de pontos"
      ]
    },
    {
      icon: CreditCard,
      title: "Pagamentos Online",
      description: "Integração com PIX, cartão e outros meios de pagamento",
      details: [
        "Pagamento via PIX",
        "Cartão de crédito/débito",
        "Parcelamento automático",
        "Controle de inadimplência",
        "Conciliação bancária"
      ]
    }
  ]

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4 mr-2" />
              Recursos do SALÃO
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Recursos do <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">SALÃO</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Tudo que você precisa para gerenciar seu salão de beleza de forma profissional
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {features.map((feature, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
                <div className="flex-1">
                  <Card className="border-0 shadow-2xl hover:shadow-3xl transition-shadow">
                    <CardContent className="p-8">
                      <div className="bg-gradient-to-r from-orange-500 to-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                        <feature.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 mb-6 text-lg">
                        {feature.description}
                      </p>
                      <ul className="space-y-3">
                        {feature.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-center">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="flex-1">
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 h-80 flex items-center justify-center">
                    <feature.icon className="h-32 w-32 text-gray-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">
              Pronto para experimentar todos os recursos?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Comece hoje mesmo com nosso teste gratuito
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Começar Gratuitamente
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                Agendar Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Recursos

