import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { 
  MessageCircle,
  Mail,
  Phone,
  Clock,
  HelpCircle,
  CheckCircle,
  Sparkles,
  Users
} from 'lucide-react'

const Suporte = () => {
  const supportChannels = [
    {
      icon: MessageCircle,
      title: "Chat Online",
      subtitle: "Mais Rápido",
      description: "Suporte via chat em tempo real",
      availability: "24/7",
      buttonText: "Entrar em Contato",
      buttonVariant: "default"
    },
    {
      icon: Mail,
      title: "E-mail",
      subtitle: "contato@salao.com",
      description: "Resposta em até 4h",
      availability: "Resposta em até 4h",
      buttonText: "Entrar em Contato",
      buttonVariant: "default"
    },
    {
      icon: Phone,
      title: "Telefone",
      subtitle: "(11) 9999-9999",
      description: "Seg-Sex 8h às 18h",
      availability: "Seg-Sex 8h às 18h",
      buttonText: "Entrar em Contato",
      buttonVariant: "default"
    }
  ]

  const faqs = [
    {
      question: "Como faço para começar a usar o SALÃO?",
      answer: "É simples! Clique em 'Começar Gratuitamente', crie sua conta e siga o passo a passo de configuração."
    },
    {
      question: "Posso cancelar minha assinatura a qualquer momento?",
      answer: "Sim, você pode cancelar sua assinatura a qualquer momento sem taxas de cancelamento."
    },
    {
      question: "Os dados ficam seguros na nuvem?",
      answer: "Sim, utilizamos criptografia avançada e servidores seguros para proteger todos os seus dados."
    },
    {
      question: "Posso importar dados de outro sistema?",
      answer: "Sim, oferecemos suporte para importação de dados de outros sistemas. Entre em contato conosco."
    },
    {
      question: "O sistema funciona em dispositivos móveis?",
      answer: "Sim, nosso sistema é totalmente responsivo e funciona perfeitamente em smartphones e tablets."
    },
    {
      question: "Existe limite de agendamentos?",
      answer: "Depende do plano escolhido. O plano gratuito tem limite de 50 agendamentos/mês, os demais são ilimitados."
    },
    {
      question: "Como funciona o suporte técnico?",
      answer: "Oferecemos suporte via chat, email e telefone. O tempo de resposta varia conforme seu plano."
    },
    {
      question: "Posso personalizar o sistema?",
      answer: "Sim, oferecemos várias opções de personalização, incluindo cores, logo e campos customizados."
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
              <HelpCircle className="h-4 w-4 mr-2" />
              Central de Suporte
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Central de <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">Suporte</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Estamos aqui para ajudar você a aproveitar ao máximo o SALÃO
            </p>
          </div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {supportChannels.map((channel, index) => (
              <Card key={index} className="text-center border-2 hover:border-orange-300 hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <channel.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {channel.title}
                    {channel.title === "Chat Online" && (
                      <span className="ml-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                        Mais Rápido
                      </span>
                    )}
                  </h3>
                  <p className="text-gray-600 font-medium">{channel.subtitle}</p>
                </CardHeader>
                
                <CardContent>
                  <p className="text-gray-700 mb-4">{channel.description}</p>
                  <div className="flex items-center justify-center mb-6">
                    <Clock className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">{channel.availability}</span>
                  </div>
                  <Button 
                    className={`w-full ${
                      index === 0 
                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
                        : index === 1
                          ? 'bg-blue-600 hover:bg-blue-700 text-white'
                          : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {channel.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-gray-600">
              Encontre respostas para as dúvidas mais comuns
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white border border-gray-200 rounded-lg px-6">
                  <AccordionTrigger className="text-left hover:no-underline py-6">
                    <div className="flex items-center">
                      <HelpCircle className="h-5 w-5 text-orange-500 mr-3 flex-shrink-0" />
                      <span className="font-semibold text-gray-900">{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="h-4 w-4 mr-2" />
              Ainda tem dúvidas?
            </div>
            
            <h2 className="text-4xl font-bold mb-6">
              Nossa equipe está pronta para ajudar você
            </h2>
            
            <p className="text-xl mb-8 opacity-90">
              Entre em contato conosco e tire todas as suas dúvidas
            </p>
            
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
              Falar com Especialista
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Suporte

