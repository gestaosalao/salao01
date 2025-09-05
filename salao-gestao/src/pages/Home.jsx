import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { 
  Calendar, 
  Users, 
  BarChart3, 
  Building2, 
  Smartphone, 
  Scissors,
  Star,
  CheckCircle,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Clock,
  Shield
} from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Calendar,
      title: "Agendamentos Inteligentes",
      description: "Sistema completo de agendamentos online com confirmação automática e lembretes"
    },
    {
      icon: Users,
      title: "Gestão de Clientes",
      description: "Cadastro completo, histórico de atendimentos e preferências dos clientes"
    },
    {
      icon: BarChart3,
      title: "Controle Financeiro",
      description: "Relatórios completos, controle de caixa e análise de faturamento"
    },
    {
      icon: Building2,
      title: "Multi-unidades",
      description: "Gerencie múltiplas filiais com controle centralizado"
    },
    {
      icon: Smartphone,
      title: "App Mobile",
      description: "Aplicativo para clientes e profissionais com todas as funcionalidades"
    },
    {
      icon: Scissors,
      title: "Gestão de Serviços",
      description: "Cadastro completo de serviços, preços e durações"
    }
  ]

  const stats = [
    { number: "5000+", label: "Salões Ativos", icon: Building2 },
    { number: "100k+", label: "Agendamentos/Mês", icon: Calendar },
    { number: "99.9%", label: "Uptime", icon: TrendingUp },
    { number: "24/7", label: "Suporte", icon: Clock }
  ]

  const testimonials = [
    {
      text: "O sistema transformou minha gestão. Agora tenho controle total dos agendamentos e financeiro. Recomendo muito!",
      author: "Maria Silva",
      role: "Proprietária - Salão Bella",
      rating: 5
    },
    {
      text: "Interface simples e funcional. Meus clientes adoram poder agendar pelo app. Aumentou muito meu faturamento!",
      author: "João Santos",
      role: "Barbeiro - Barbearia Moderna",
      rating: 5
    },
    {
      text: "Melhor investimento que fiz! Automatizou tudo e posso focar no que importa: atender bem meus clientes.",
      author: "Ana Costa",
      role: "Gestora - Beauty Center",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-purple-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4 mr-2" />
              Sistema Profissional de Gestão
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Gestão <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">Profissional</span> para Salões
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Sistema completo para gerenciar seu salão ou barbearia com eficiência, 
              controle de agendamentos, clientes e muito mais.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg">
                Teste Gratuito
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Link to="/planos">
                <Button size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-4 text-lg">
                  Ver Planos
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2">
                    <stat.icon className="h-8 w-8 text-orange-500" />
                  </div>
                  <div className="text-3xl font-bold text-orange-600 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Tudo que Você Precisa em um Só Lugar
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Funcionalidades poderosas para modernizar e automatizar seu negócio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-105">
                <CardContent className="p-8">
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl text-gray-600">
              Depoimentos de quem já transformou seu negócio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 mb-6 italic">
                    "{testimonial.text}"
                  </blockquote>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4 mr-2" />
              Transforme seu negócio hoje
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Pronto para revolucionar seu salão?
            </h2>
            
            <p className="text-xl mb-8 opacity-90">
              Comece hoje mesmo com nosso plano gratuito
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Começar Agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Link to="/planos">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                  Ver Planos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home

