'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle, Wine, Users, Shield, Target, MessageSquare, ArrowRight, Heart } from 'lucide-react'

export default function Home() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-pink-400/10"></div>
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Heart className="w-4 h-4" />
                Inspirado en el Mindset Unicornio de Karla Huerta
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              ¿Cansado de que las{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                Conversaciones de Negocios
              </span>
              {' '}Terminen en{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                "Gritos de Ego"?
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed">
              El juego que transforma las tensiones de socios en{' '}
              <span className="font-semibold text-purple-600">acuerdos claros</span>... y{' '}
              <span className="font-semibold text-pink-600">duraderos</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                onClick={() => window.open('https://www.elblogdelunicornio.com/cart-page', '_blank')}
              >
                Obtener el Juego - $149 MXN
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-purple-300 text-purple-700 hover:bg-purple-50 px-8 py-6 text-lg font-semibold"
              >
                <Wine className="mr-2 w-5 h-5" />
                Aprende Más
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 text-slate-500">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>Para Socios</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                <span>Enfocado en Negocios</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span>Previene Conflictos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
              Lo sé. Tienes un negocio (o estás por crearlo) y con él vienen las{' '}
              <span className="text-red-500">conversaciones difíciles</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="border-l-4 border-l-red-400">
                <CardContent className="p-6">
                  <div className="text-red-500 mb-4">💰</div>
                  <h3 className="font-semibold text-slate-900 mb-2">Dinero</h3>
                  <p className="text-slate-600 text-sm">Las discusiones sobre inversión, reparto y finanzas pueden volverse tensas</p>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-orange-400">
                <CardContent className="p-6">
                  <div className="text-orange-500 mb-4">📋</div>
                  <h3 className="font-semibold text-slate-900 mb-2">Reparto de Tareas</h3>
                  <p className="text-slate-600 text-sm">¿Quién hace qué? Las expectativas no siempre coinciden con la realidad</p>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-yellow-400">
                <CardContent className="p-6">
                  <div className="text-yellow-500 mb-4">🎯</div>
                  <h3 className="font-semibold text-slate-900 mb-2">Expectativas</h3>
                  <p className="text-slate-600 text-sm">Visiones diferentes sobre el futuro y el crecimiento del negocio</p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 border border-red-100">
              <p className="text-lg text-slate-700 leading-relaxed">
                Pero seamos honestos: en esas charlas, a menudo pesa más el{' '}
                <span className="font-bold text-red-600">ego</span> que el negocio. 
                Se trata de "ganar" o tener la razón, y no de lo que realmente importa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Este no es un juego digital más.
              </h2>
              <p className="text-xl text-slate-600">
                Son <span className="font-bold text-purple-600">47 cartas físicas</span> para hacer que esas conversaciones difíciles sean más light
              </p>
            </div>

            <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      El Trato: ¡Menos Gritos, Más Negocios!
                    </h3>
                    <p className="text-slate-600 mb-6">
                      Agarra la botella de vino o jugo que más te guste y a jugar. 
                      Es hora de dejar los discursos "aburridos y sin ninguna profundidad" 
                      y pasar a la acción que realmente cambia tu futuro empresarial.
                    </p>
                    <Button 
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      onClick={() => window.open('https://www.elblogdelunicornio.com/cart-page', '_blank')}
                    >
                      <Wine className="mr-2 w-4 h-4" />
                      Obtener por $149 MXN
                    </Button>
                  </div>
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center">
                        <div className="text-6xl">🃏</div>
                      </div>
                      <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg">
                        <div className="text-purple-600 font-bold text-sm">47</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Lo que el Juego te Garantiza
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-purple-50 to-purple-100">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">Conversaciones ligeras</h3>
                  <p className="text-slate-600 text-sm">
                    Convierte un debate tenso en un ejercicio simple y guiado. 
                    Es más fácil hablar con una copa de vino o jugo en la mano.
                  </p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-red-50 to-red-100">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">Prevención de Problemas</h3>
                  <p className="text-slate-600 text-sm">
                    Te obliga a definir los escenarios de crisis y crecimiento. 
                    Prevenimos antes de que el dolor te "raje duro por dentro".
                  </p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-blue-100">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">Claridad Innegociable</h3>
                  <p className="text-slate-600 text-sm">
                    Te enfocas en lo que realmente debería importar: el negocio. 
                    Dejas el ego fuera y asientas bases sólidas.
                  </p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-green-50 to-green-100">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">Un Idioma Común</h3>
                  <p className="text-slate-600 text-sm">
                    Podrás alinearte con tu equipo. Las personas actúan por lo que 
                    "visualizan", no por lo que "escuchan".
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Es la forma más sencilla de asegurarte de que{' '}
              <span className="underline decoration-4 decoration-yellow-300">el negocio es el foco</span>, 
              {' '}no el orgullo.
            </h2>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Te centras en el éxito presente, pero no quieres lamentar los problemas futuros 
              por no haber "platicado" los puntos cruciales hoy. 
              Con <span className="font-bold">47 cartas físicas</span> tendrás las herramientas perfectas.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-center justify-center mb-6">
                <Wine className="w-8 h-8 text-yellow-300 mr-3" />
                <span className="text-2xl font-bold text-white">¡Menos Gritos, Más Negocios!</span>
              </div>
              
              <Button 
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                onClick={() => window.open('https://www.elblogdelunicornio.com/cart-page', '_blank')}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {isHovered ? 'Comprar Ahora' : 'Obtener el Juego - $149 MXN'}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              
              <p className="text-white/80 text-sm mt-4">
                47 cartas físicas • Envío a domicilio • Juego completo
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}