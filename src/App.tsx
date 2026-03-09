/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  Bell,
  Loader2,
  ExternalLink,
  Menu,
  Search,
  ThumbsUp
} from 'lucide-react';

// --- Types ---
type Step = 
  | 'welcome' 
  | 'q1' 
  | 'q2' 
  | 'interstitial' 
  | 'q3' 
  | 'video1' 
  | 'interstitial_attention'
  | 'q_food' 
  | 'q_shame' 
  | 'q_clothes' 
  | 'q_swelling' 
  | 'q_touch_pain' 
  | 'q_marks' 
  | 'q_tried_everything'
  | 'q_natural_solution'
  | 'q_health_improvement'
  | 'q_best_time'
  | 'q_life_change'
  | 'q_health_precious'
  | 'interstitial_transform'
  | 'analyzing_v2'
  | 'result_v2'
  | 'sales_page';

interface QuizState {
  currentStep: Step;
  answers: Record<string, string>;
  progress: number;
}

export default function App() {
  const [state, setState] = useState<QuizState>({
    currentStep: 'welcome',
    answers: {},
    progress: 5,
  });

  const updateStep = (nextStep: Step, progress: number) => {
    setState(prev => ({ ...prev, currentStep: nextStep, progress }));
    window.scrollTo(0, 0);
  };

  const handleAnswer = (questionId: string, answer: string, nextStep: Step, nextProgress: number) => {
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: answer },
      currentStep: nextStep,
      progress: nextProgress
    }));
    window.scrollTo(0, 0);
  };

  // --- Components ---

  const Logo = () => (
    <div className="flex justify-center py-8">
      <div className="w-20 h-20 rounded-full border-2 border-[#D1C4E9] flex items-center justify-center bg-white shadow-sm overflow-hidden p-1">
        <div className="text-[8px] font-bold text-center leading-tight text-[#7E57C2] uppercase tracking-tighter">
          Protocolo<br/>Anti-Lipedema
          <div className="text-[12px] mt-0.5">❤️</div>
        </div>
      </div>
    </div>
  );

  const ProgressBar = () => (
    <div className="w-full max-w-md mx-auto px-4 mb-12">
      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-[#B39DDB]"
          initial={{ width: 0 }}
          animate={{ width: `${state.progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );

  // --- Step Renderers ---

  const WelcomeStep = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h1 className="text-2xl font-bold text-center mb-4 leading-tight">
        <span className="text-[#00C853] underline decoration-2 underline-offset-4">Consulta gratuita</span> para que descubrir si tienes <span className="text-black">lipedema</span> ✅
      </h1>
      
      <p className="text-sm text-center text-gray-700 mb-6 leading-relaxed">
        Responde este test de <strong>2 minutos</strong>, descubre si la hinchazón en tus piernas podría ser lipedema y recibe un <strong>Protocolo AntiLipedema</strong> personalizado por la <strong>Dra. Laura Castillo</strong> a para <strong>reducir la acumulación de grasa y la hinchazón de las piernas rápidamente.</strong>
      </p>

      <div className="mb-6 rounded-xl overflow-hidden shadow-sm border border-gray-100">
        <img 
          src="https://media.inlead.cloud/uploads/29423/2025-10-28/lg-RQWDc-no-es-tu-culpa-podria-ser-lipedema.png" 
          alt="No es tu culpa: podría ser lipedema" 
          className="w-full h-auto object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="bg-[#EF9A9A]/30 rounded-2xl p-5 mb-8 border border-[#EF9A9A]/50">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Bell className="w-4 h-4 text-[#D32F2F] fill-[#D32F2F]/20" />
          <span className="font-bold text-sm">Atención:</span>
        </div>
        <p className="text-xs text-center text-gray-800 leading-relaxed">
          Para garantizar la máxima precisión en tu diagnóstico, la <strong>Dra. Laura Castillo</strong> y su equipo revisan personalmente los resultados de cada test. Por este motivo, solo entregamos 10 nuevos protocolos al día.
          <br/><br/>
          <strong>Asegura tu análisis personalizado ahora, antes de que se agoten los cupos de hoy.</strong>
        </p>
      </div>

      <button 
        onClick={() => updateStep('q1', 10)}
        className="w-full py-4 bg-[#C5CAE9] hover:bg-[#B39DDB] text-[#3F51B5] font-bold rounded-xl shadow-[0_4px_0_0_#9FA8DA] active:translate-y-1 active:shadow-none transition-all uppercase text-sm tracking-wide"
      >
        Empezar Consulta Gratuita
      </button>
    </div>
  );

  const Question1 = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Cuál de estas fotos se parece más a tus piernas hoy?
      </h2>
      <p className="text-xs text-center text-red-500 italic mb-8">
        Elige la opción que mejor muestre cómo están tus piernas ahora.
      </p>

      <div className="grid grid-cols-2 gap-4">
        {[
          { id: 'smooth', label: 'Lisas y firmes', img: 'https://media.inlead.cloud/uploads/29423/2025-10-20/md-4P7Pk-screenshot-2025-10-20-134447.png' },
          { id: 'swollen', label: 'Hinchadas', img: 'https://media.inlead.cloud/uploads/29423/2025-10-20/md-NEiUJ-screenshot-2025-10-20-134507.png' },
          { id: 'fat', label: 'Acumulación de grasa', img: 'https://media.inlead.cloud/uploads/29423/2025-10-20/md-G17dq-screenshot-2025-10-20-134518.png' },
          { id: 'unsure', label: 'No estoy segura', img: 'https://media.inlead.cloud/uploads/29423/2025-10-20/md-oM78L-design-sem-nome-3.png' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('leg_type', opt.id, 'q2', 20)}
            className="group relative bg-white border border-[#D1C4E9] rounded-2xl overflow-hidden hover:border-[#7E57C2] transition-colors text-left"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={opt.img} 
                alt={opt.label} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-3 bg-[#D1C4E9]/40 flex items-center justify-between">
              <span className="text-xs font-bold italic text-[#311B92]">{opt.label}</span>
              <div className="w-5 h-5 rounded-full bg-[#B39DDB] flex items-center justify-center">
                <ChevronRight className="w-3 h-3 text-white" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const Question2 = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Con qué frecuencia te sientes incómoda con tus piernas o cuerpo?
      </h2>
      <p className="text-xs text-center text-gray-600 underline mb-8">
        Elige la opción que más se parezca a ti:
      </p>

      <div className="space-y-3">
        {[
          { id: 'daily', label: 'Casi todos los días.', emoji: '😭' },
          { id: 'weekly', label: 'Algunas vezes por semana.', emoji: '😔' },
          { id: 'monthly', label: 'De vez en cuando, (una o dos veces al mes).', emoji: '😑' },
          { id: 'good', label: 'Me siento bien con mi corpo.', emoji: '😊' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('discomfort', opt.id, 'interstitial', 30)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const InterstitialStep = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <div className="bg-red-600 text-white text-center py-2 px-4 inline-block mx-auto w-full mb-4 rounded-sm">
        <h2 className="text-xl font-black italic tracking-tighter">SABÍAS ESTO?</h2>
      </div>
      
      <p className="text-center font-bold text-gray-800 mb-6 leading-tight">
        Las cirugías y los drenajes <span className="text-red-600">no tratan la causa del lipedema</span>, solo alivian temporalmente.
      </p>

      <p className="text-xs text-center text-gray-600 mb-6">
        <span className="underline">Mira abajo un ejemplo real la transformación de alguien que siguió el Protocolo AntiLipedema</span> 👇✅
      </p>

      <div className="rounded-3xl overflow-hidden shadow-lg mb-8 border-4 border-white">
        <img 
          src="https://media.inlead.cloud/uploads/29423/2025-10-23/lg-N4x5e-prova-social-lipedema-03.png" 
          alt="Transformação Real" 
          className="w-full h-auto"
          referrerPolicy="no-referrer"
        />
      </div>

      <button 
        onClick={() => updateStep('q3', 40)}
        className="w-full py-4 bg-[#C5CAE9] hover:bg-[#B39DDB] text-[#3F51B5] font-bold rounded-xl shadow-[0_4px_0_0_#9FA8DA] active:translate-y-1 active:shadow-none transition-all text-sm"
      >
        Continuar Consulta
      </button>
    </div>
  );

  const Question3 = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Hace cuánto tiempo convives con estos síntomas?
      </h2>
      <p className="text-xs text-center text-gray-600 underline mb-8">
        Elige la opción que más represente tu realidad:
      </p>

      <div className="space-y-3">
        {[
          { id: 'recent', label: 'Lo descubrí recientemente', icon: <div className="bg-blue-600 text-white text-[8px] font-bold p-1 rounded-sm">NEW</div> },
          { id: '1year', label: 'Hace más de 1 año', icon: <Calendar className="w-6 h-6 text-gray-700" /> },
          { id: '3years', label: 'Hace más de 3 años', icon: <AlertCircle className="w-6 h-6 text-yellow-500" /> },
          { id: '5years', label: 'Hace más de 5 años', icon: <Bell className="w-6 h-6 text-red-500 fill-red-500/20" /> },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('duration', opt.id, 'video1', 50)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 flex justify-center">{opt.icon}</div>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const Video1Step = () => {
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => {
        setShowButton(true);
      }, 40000); // 40 seconds
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className="max-w-md mx-auto px-6 pb-12 text-center">
        <h2 className="text-xl font-bold mb-6">Primero que nada, déjame presentarme:</h2>
        
        <div className="mb-8 rounded-2xl overflow-hidden shadow-2xl bg-white relative border-4 border-white">
          <div id="ifr_69ae3e07707a223087889614_wrapper" style={{ margin: '0 auto', width: '100%' }}>
            <div style={{ position: 'relative', padding: '178.21782178217822% 0 0 0' }} id="ifr_69ae3e07707a223087889614_aspect">
              <iframe 
                src="https://scripts.converteai.net/c0e17924-0298-4e12-a0ac-caac47051124/players/69ae3e07707a223087889614/embed.html" 
                id="ifr_69ae3e07707a223087889614" 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} 
                referrerPolicy="origin" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showButton && (
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => updateStep('interstitial_attention', 55)}
              className="w-full py-4 bg-[#C5CAE9] hover:bg-[#B39DDB] text-[#3F51B5] font-bold rounded-xl shadow-[0_4px_0_0_#9FA8DA] active:translate-y-1 active:shadow-none transition-all text-sm uppercase"
            >
              Continuar Consulta
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const InterstitialAttentionStep = () => (
    <div className="max-w-md mx-auto px-6 pb-12 text-center">
      <h2 className="text-2xl font-black mb-4 tracking-tight">ATENCIÓN!</h2>
      <p className="text-sm text-gray-800 mb-6 leading-tight">
        Las siguientes preguntas son <strong>muy importantes</strong>, ya que mostrarán si estás lista para <span className="text-red-600 font-bold">reducir medidas, hinchazón y dolores</span> en solo <strong>21 días</strong> con la ayuda de nuestro <strong>Protocolo Natural AntiLipedema</strong>.
      </p>
      
      <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white mb-8">
        <img 
          src="https://media.inlead.cloud/uploads/29423/2025-10-28/lg-LwFj6-imagem-lipedema-top.png" 
          alt="Atención" 
          className="w-full h-auto"
          referrerPolicy="no-referrer"
        />
      </div>

      <button 
        onClick={() => updateStep('q_food', 60)}
        className="w-full py-4 bg-[#C5CAE9] hover:bg-[#B39DDB] text-[#3F51B5] font-bold rounded-xl shadow-[0_4px_0_0_#9FA8DA] active:translate-y-1 active:shadow-none transition-all text-sm uppercase"
      >
        Continuar Consulta
      </button>
    </div>
  );

  const QuestionFood = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Tienes alguna restricción alimentaria?
      </h2>
      <p className="text-xs text-center text-gray-600 underline mb-8">
        Elige la opción que más se parezca a ti:
      </p>

      <div className="space-y-3">
        {[
          { id: 'yes', label: 'Sí, tengo restricciones y evito algunos alimentos.', emoji: '🚫' },
          { id: 'no', label: 'No, como de todo sin problemas.', emoji: '😊' },
          { id: 'bad', label: 'Algunos alimentos me hacen sentir mal.', emoji: '🤢' },
          { id: 'unsure', label: 'No estoy segura, nunca me he puesto a pensar en eso.', emoji: '🤔' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('food_restriction', opt.id, 'q_shame', 65)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionShame = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Te da vergüenza mostrar tus piernas o tu cuerpo frente a tu pareja?
      </h2>
      <p className="text-xs text-center text-gray-600 underline mb-8">
        Elige la opción que más se parezca a ti:
      </p>

      <div className="space-y-3">
        {[
          { id: 'very', label: 'Sí, me da mucha vergüenza. Evito usar vestidos, shorts o trajes de baño.', emoji: '😔' },
          { id: 'sometimes', label: 'A veces me siento mal y trato de ocultar mi cuerpo, incluso con mi pareja.', emoji: '😭' },
          { id: 'others', label: 'No siempre, pero me incomoda cuando otras personas miran mis piernas.', emoji: '😣' },
          { id: 'no', label: 'No, me siento bien con mi cuerpo, aunque noto cambios que no entiendo.', emoji: '🤔' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('shame', opt.id, 'q_clothes', 70)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionClothes = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Te cuesta trabajo encontrar ropa que te quede bien?
      </h2>
      <p className="text-xs text-center text-gray-600 underline mb-8">
        Elige la opción que más se parezca a ti:
      </p>

      <div className="space-y-3">
        {[
          { id: 'size', label: 'Sí, siempre me cuesta encontrar ropa de mi talla.', emoji: '😭' },
          { id: 'specific', label: 'Tengo dificultad principalmente con pantalones, shorts, faldas y ropa interior.', emoji: '👖' },
          { id: 'stopped', label: 'Hace tiempo que dejé de comprar ropa.', emoji: '😢' },
          { id: 'no_care', label: 'No me gusta mi cuerpo y ni siquiera me preocupo por la ropa.', emoji: '😐' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('clothes', opt.id, 'q_swelling', 75)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionSwelling = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Sufres de hinchazón en las piernas, brazos o caderas?
      </h2>
      <p className="text-xs text-center text-gray-600 underline mb-8">
        Selecciona la opción que más te represente:
      </p>

      <div className="space-y-3">
        {[
          { id: 'always', label: 'Sí, mis piernas siempre están hinchadas.', emoji: '😭' },
          { id: 'pain', label: 'Sí, además de hincharse, siento dolor.', emoji: '😣' },
          { id: 'no', label: 'No, mis piernas están bien. Mis piernas nunca se hinchan.', emoji: '😊' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('swelling', opt.id, 'q_touch_pain', 80)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionTouchPain = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Sientes dolor al tocar tus piernas, caderas o brazos?
      </h2>
      <p className="text-xs text-center text-gray-600 underline mb-8">
        Elige la opción que más se ajuste a ti:
      </p>

      <div className="space-y-3">
        {[
          { id: 'always', label: 'Sí, siento dolor todo el tiempo.', emoji: '😭' },
          { id: 'mild', label: 'Sí, pero son dolores leves.', emoji: '😣' },
          { id: 'sometimes', label: 'Sí, siento dolor de vez en cuando.', emoji: '😢' },
          { id: 'no', label: 'No, no tengo dolor en esas partes del cuerpo.', emoji: '😊' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('touch_pain', opt.id, 'q_marks', 85)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionMarks = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Notas marcas profundas en las piernas al quitarte la ropa, como en la imagen de abajo?
      </h2>
      <p className="text-xs text-center text-gray-600 underline mb-8">
        Elige la opción que más se ajuste a ti:
      </p>

      <div className="mb-8 rounded-3xl overflow-hidden shadow-sm border border-gray-100">
        <img 
          src="https://uploadthingy.s3.us-west-1.amazonaws.com/4ge5gzuHf48wNS9HaJaGCz/gempages_541671622348637232-7a3a123c-f1c8-4b25-b1a4-f051e570e74b.webp" 
          alt="Marcas profundas" 
          className="w-full h-auto"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="space-y-3">
        {[
          { id: 'exactly', label: 'Sí, mis piernas se ven exactamente así!', sub: '"Este es un signo inicial de lipedema, necesitamos actuar ahora!"', emoji: '😭' },
          { id: 'sometimes', label: 'A veces, depende de la ropa que esté usando.', sub: '"Sin cuidado, esto puede empeorar cada vez más."', emoji: '😔' },
          { id: 'marked', label: 'Mis piernas quedan marcadas, pero no tanto como en la foto.', sub: '"Esto requiere atención, ya que puede agravarse con el tiempo."', emoji: '😑' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('marks', opt.id, 'q_tried_everything', 88)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group text-left"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl flex-shrink-0">{opt.emoji}</span>
              <div>
                <span className="text-sm font-bold text-gray-800 block">{opt.label}</span>
                <span className="text-[10px] text-gray-500 italic">{opt.sub}</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2] flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionTriedEverything = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-2">
        Ya intentaste de todo para tratar la hinchazón?
      </h2>
      <p className="text-xs text-center text-gray-600 underline mb-8">
        Elige la opción que más se ajuste a ti:
      </p>

      <div className="space-y-3">
        {[
          { id: 'everything', label: 'Ya intenté de todo y nunca tuve resultados de verdad.', emoji: '😢' },
          { id: 'gym_diet', label: 'Ya intenté gimnasio y dietas.', emoji: '😣' },
          { id: 'not_yet', label: 'Aún no lo he intentado!', emoji: '🤔' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('tried_everything', opt.id, 'q_natural_solution', 90)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionNaturalSolution = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-4 leading-tight">
        Tu quieres una solución <span className="text-green-600">100% natural</span> para eliminar el lipedema y reducir la hinchazón, sin medicamentos ni cirugías?
      </h2>
      <p className="text-xs text-center text-gray-600 mb-8">
        Tú decides: <span className="text-green-600 font-bold">un protocolo natural y seguro</span> o <span className="text-red-600 font-bold">medicamentos y cirugías</span> que no resuelven la causa del problema.
        <br/><br/>
        <span className="underline font-bold">Elige abajo</span> 👇
      </p>

      <div className="space-y-3">
        {[
          { id: 'yes', label: 'Sí, quiero MUCHO esta solución natural!', emoji: '😍' },
          { id: 'no', label: 'No, prefiero seguir gastando en tratamientos que no solucionan nada.', emoji: '😣' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('natural_solution', opt.id, 'q_health_improvement', 92)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionHealthImprovement = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-4 leading-tight">
        Deseas tratar el lipedema controlando no solo los dolores, sino también <span className="text-green-600">mejorando tu salud</span> y reduciendo medidas de tu cuerpo?
      </h2>
      <p className="text-xs text-center text-gray-600 mb-8">
        Puedes <strong>detener el avance del lipedema y mejorar tu salud</strong>, pero necesitas <strong>actuar ahora</strong>.
        <br/><br/>
        <span className="underline font-bold">Elige abajo</span> 👇
      </p>

      <div className="space-y-3">
        {[
          { id: 'yes', label: 'Sí, quiero melhorar mi salud y reducir medidas!', emoji: '😍' },
          { id: 'no', label: 'No, prefiero no hacer câmbios por ahora.', emoji: '😢' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('health_improvement', opt.id, 'q_best_time', 94)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionBestTime = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-4 leading-tight">
        Cuál es el mejor momento del día para realizar tu rutina de drenaje <span className="text-red-600">AntiLipedema</span> de 5 minutos durante los próximos <span className="text-green-600 underline">21 días</span>?
      </h2>
      <p className="text-xs text-center text-blue-600 underline mb-8 cursor-help">
        (Puedes ajustar el horario según tu rutina durante el proceso)
      </p>

      <div className="space-y-3">
        {[
          { id: 'morning', label: 'Mañana', emoji: '🌅' },
          { id: 'afternoon', label: 'Tarde', emoji: '🌞' },
          { id: 'night', label: 'Noche', emoji: '🌙' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('best_time', opt.id, 'q_life_change', 96)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionLifeChange = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-4 leading-tight">
        Crees que tu vida puede cambiar hoy mismo? Creer es el primer paso, y estos síntomas de hinchazón en las piernas, en el cuerpo, dolor al tacto y sensación de peso corporal, <span className="text-green-600">desaparecerán en pocos días</span> con nuestro protocolo.
      </h2>
      <p className="text-xs text-center text-gray-600 mb-8">
        <span className="underline font-bold">Elige abajo</span> 👇
      </p>

      <div className="space-y-3">
        {[
          { id: 'much', label: 'Creo muchísimo!', emoji: '😍' },
          { id: 'little', label: 'Creo poco!', emoji: '😔' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('life_change', opt.id, 'q_health_precious', 98)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const QuestionHealthPrecious = () => (
    <div className="max-w-md mx-auto px-6 pb-12">
      <h2 className="text-xl font-bold text-center mb-4 leading-tight">
        También crees que nuestra salud es el bien más precioso que <span className="text-green-600 underline">Dios nos ha dado</span>?
      </h2>
      <p className="text-xs text-center text-gray-600 mb-8">
        <span className="underline font-bold">Selecciona abajo</span> 👇
      </p>

      <div className="space-y-3">
        {[
          { id: 'much', label: 'Sí, mucho!', emoji: '🥰' },
          { id: 'now', label: 'Sí, quiero empezar ahora!', emoji: '😁' },
        ].map((opt) => (
          <button 
            key={opt.id}
            onClick={() => handleAnswer('health_precious', opt.id, 'interstitial_transform', 99)}
            className="w-full p-4 bg-white border border-[#D1C4E9] rounded-2xl flex items-center justify-between hover:bg-[#F3E5F5] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-sm font-bold text-gray-800">{opt.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#7E57C2]" />
          </button>
        ))}
      </div>
    </div>
  );

  const InterstitialTransformStep = () => (
    <div className="max-w-md mx-auto px-6 pb-12 text-center">
      <h2 className="text-xl font-bold mb-4 leading-tight">
        <span className="text-green-600">En solo 21 días</span>, puedes transformar tus piernas y decir adiós a la hinchazón y a los dolores del lipedema...
      </h2>
      <p className="text-xs text-gray-600 mb-6">
        Después de iniciar el Protocolo, mira el resultado que <strong>Carmen Mendez</strong> logró con nuestro <strong>Protocolo Natural AntiLipedema</strong>:
      </p>
      
      <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white mb-8">
        <img 
          src="https://media.inlead.cloud/uploads/29423/2025-10-28/lg-vd2K0-screenshot-2025-10-28-135858.png" 
          alt="Transformación Carmen" 
          className="w-full h-auto"
          referrerPolicy="no-referrer"
        />
      </div>

      <button 
        onClick={() => updateStep('analyzing_v2', 100)}
        className="w-full py-4 bg-[#C5CAE9] hover:bg-[#B39DDB] text-[#3F51B5] font-bold rounded-xl shadow-[0_4px_0_0_#9FA8DA] active:translate-y-1 active:shadow-none transition-all text-sm uppercase"
      >
        Continuar Consulta
      </button>
    </div>
  );

  const AnalyzingV2Step = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 85) {
            clearInterval(interval);
            setTimeout(() => updateStep('result_v2', 100), 1000);
            return 85;
          }
          return prev + 5;
        });
      }, 150);
      return () => clearInterval(interval);
    }, []);

    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center">
        <div className="w-full bg-gray-100 h-2 rounded-full mb-2 overflow-hidden">
          <div className="h-full bg-[#B39DDB]" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between text-[10px] text-[#B39DDB] font-bold mb-8">
          <span>Cargando...</span>
          <span>{progress}%</span>
        </div>

        <h2 className="text-lg font-bold text-green-600 underline mb-6">Analizando tus respuestas...</h2>
        <p className="text-sm font-bold text-gray-800">
          Preparando tu diagnóstico personalizado, esto puede tardar unos segundos...
        </p>
      </div>
    );
  };

  const ResultV2Step = () => (
    <div className="max-w-md mx-auto px-6 pb-12 text-center">
      <h2 className="text-xl font-bold mb-4 text-center">Tu evaluación está lista:</h2>
      <p className="text-sm font-bold underline mb-6 cursor-help text-center">Mira tu diagnóstico 👇</p>
      
      <div className="mb-8 p-6 bg-white rounded-3xl shadow-sm border border-gray-100">
        {/* Simulated Graph */}
        <div className="relative h-48 w-full mt-4">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 400 200">
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4ADE80" />
                <stop offset="33%" stopColor="#FACC15" />
                <stop offset="66%" stopColor="#FB923C" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
            </defs>
            {/* Background Grid Lines (Subtle) */}
            <line x1="0" y1="180" x2="400" y2="180" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="0" y1="140" x2="400" y2="140" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="0" y1="100" x2="400" y2="100" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="0" y1="60" x2="400" y2="60" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="0" y1="20" x2="400" y2="20" stroke="#F1F5F9" strokeWidth="1" />

            <path 
              d="M 10 160 C 100 150, 200 120, 390 30" 
              fill="none" 
              stroke="url(#grad)" 
              strokeWidth="14" 
              strokeLinecap="round"
            />
            
            {/* Points */}
            <circle cx="10" cy="160" r="6" fill="#4ADE80" />
            <circle cx="140" cy="140" r="6" fill="#FACC15" />
            <circle cx="260" cy="95" r="10" fill="#FB923C" stroke="white" strokeWidth="3" />
            <circle cx="390" cy="30" r="6" fill="#EF4444" />
            
            {/* Label "Tú" */}
            <g transform="translate(245, 45)">
              <rect x="0" y="0" width="32" height="18" rx="4" fill="#FB923C" />
              <text x="16" y="13" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">Tú</text>
              <path d="M 16 18 L 16 45" stroke="#FB923C" strokeWidth="2" strokeDasharray="3 3" />
            </g>
          </svg>
          <div className="absolute -bottom-6 w-full flex justify-between text-[9px] font-bold text-gray-400 px-2">
            <span>Grado 1</span>
            <span>Grado 2</span>
            <span>Grado 3</span>
            <span>Grado 4</span>
          </div>
        </div>
      </div>

      <div className="bg-[#FFF1F1] border border-[#FFE4E4] rounded-2xl p-4 mb-8">
        <h3 className="text-[#FF4444] font-black text-sm mb-1 flex items-center justify-center gap-2">
          🚨 IMPORTANTE!!! 🚨
        </h3>
        <p className="text-[#FF7070] text-[11px] font-bold leading-tight">
          Así podría ser tu cuerpo si no empiezas a cuidar tu lipedema hoy."
        </p>
      </div>

      <div className="rounded-3xl overflow-hidden shadow-lg mb-8 border-4 border-white">
        <img 
          src="https://media.inlead.cloud/uploads/29423/2025-10-28/lg-vd2K0-screenshot-2025-10-28-135858.png" 
          alt="Reflexión" 
          className="w-full h-auto"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="bg-[#F0FFF4] border border-[#DCFCE7] rounded-2xl p-6 mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-4 h-4 rounded-full bg-[#22C55E] shadow-[0_0_10px_rgba(34,197,94,0.4)] flex-shrink-0" />
          <p className="text-[#15803D] font-bold text-xs leading-tight">Tienes un perfil que se ajusta para realizar el Protocolo Natural AntiLipedema.</p>
        </div>
        <p className="text-[11px] text-[#16A34A] leading-relaxed">
          Según tus respuestas, hemos comprobado que estás lista para reducir la inflamación del lipedema mediante un <strong>Té Natural AntiLipedema</strong>, sin necesidad de medicamentos ni cirugías.
        </p>
      </div>

      <button 
        onClick={() => updateStep('sales_page', 100)}
        className="w-full py-5 bg-[#22C55E] hover:bg-[#16A34A] text-white font-black rounded-2xl shadow-[0_6px_0_0_#15803D] active:translate-y-1 active:shadow-none transition-all uppercase text-sm tracking-wide"
      >
        SÍ, QUIERO MI PROTOCOLO AHORA!
      </button>
    </div>
  );

  const SalesPageStep = () => (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* CNN Header */}
      <header className="bg-white text-[#B71C1C] sticky top-0 z-50 shadow-sm border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="p-1 hover:bg-gray-100 rounded-full transition-colors"><Menu className="w-6 h-6" /></button>
            <span className="font-black text-2xl tracking-tighter italic">SALUD</span>
          </div>
          <button className="p-1 hover:bg-gray-100 rounded-full transition-colors"><Search className="w-6 h-6" /></button>
        </div>
      </header>

      <article className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-black mb-6 leading-tight text-center tracking-tight">
          La Dra. Laura Castillo, biomédica, revela cómo tratar el lipedema en solo 21 días.
        </h1>
        <p className="text-[#B71C1C] font-bold mb-8 text-center text-lg leading-snug">
          4 infusiones para eliminar los nódulos del lipedema y acabar con el dolor en piernas y brazos.
        </p>
        
        <div className="text-[11px] text-gray-500 mb-8 border-b border-gray-100 pb-4 flex flex-col items-center gap-2">
          <div className="text-center">
            <p>Por <strong>CNN Notícias</strong></p>
            <p>Publicado Martes, 3 de noviembre de 2025</p>
          </div>
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold">f</div>
            <div className="w-6 h-6 rounded-full bg-sky-400 flex items-center justify-center text-white text-[10px] font-bold">t</div>
          </div>
        </div>

        {/* Video Player */}
        <div className="mb-6 rounded-2xl overflow-hidden shadow-2xl bg-white relative border-4 border-white">
          <div id="ifr_69ae4f7d6e1bd68075b16e3a_wrapper" style={{ margin: '0 auto', width: '100%' }}>
            <div style={{ position: 'relative', padding: '178.21782178217822% 0 0 0' }} id="ifr_69ae4f7d6e1bd68075b16e3a_aspect">
              <iframe 
                src="https://scripts.converteai.net/c0e17924-0298-4e12-a0ac-caac47051124/players/69ae4f7d6e1bd68075b16e3a/embed.html" 
                id="ifr_69ae4f7d6e1bd68075b16e3a" 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} 
                referrerPolicy="origin" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mb-12 bg-red-50 py-2 rounded-full">
          <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          <span className="text-[11px] text-red-600 font-bold">566 Personas viendo ahora mismo.</span>
        </div>

        {/* Comments Section */}
        <section className="border-t border-gray-200 pt-10">
          <div className="flex flex-col items-center gap-2 mb-8">
            <h3 className="font-bold text-sm text-gray-600 uppercase tracking-wider text-center">Lo que la gente está diciendo sobre este tratamiento</h3>
            <span className="text-[10px] text-gray-400 font-bold">1.2k comentarios</span>
          </div>
          
          <div className="space-y-8">
            {[
              { name: 'Claudia Fernández', text: 'Lo compré para mi mamá, le está ayudando bastante.', likes: 8, time: '28 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/wYFJDb6772271.png' },
              { name: 'Verónica Torres', text: 'Quiero comprar más, pero quería hablar con la doctora antes. ¿Será que puedo conseguir su número?', likes: 15, time: '12 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/cbWArS7010848.png' },
              { name: 'Laura Ramírez', text: 'Verónica, sí, ella comparte su número y puedes ponerte en contacto directo con ella.', likes: 13, time: '1 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/ECRQCP7632084.png' },
              { name: 'Carolina Martínez', text: 'Me gustó el acompañamiento, el soporte es bueno y responden muy rápido. Estoy contenta con los resultados', likes: 7, time: '10 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/BIwryY6518382.png' },
              { name: 'Adriana López', text: 'Ella es muy amable y atenta. Me encanta. Llevo 15 días tomando las infusiones y ya siento la diferencia.', likes: 4, time: '3 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/SsSDdA5982423.png' },
              { name: 'Marcela Vargas', text: 'Pueden comprar con tranquilidad, ayuda muchísimo, sobre todo para quienes ya pasaron de los 40.', likes: 6, time: '2 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/XBsNtj6142406.png' },
              { name: 'Briane alez', text: 'Quiero ir a su evento ahora a fin de año.', likes: 22, time: '1 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/BKRSxn6280834.jpeg' },
              { name: 'ana luiza', text: 'Yo también quiero. Estoy estudiando en la universidad y he aprendido muchísimo. ¡Imagínate en el evento presencial! Ella es una leyenda en todo lo relacionado con el lipedema y la pérdida de peso.', likes: 15, time: '1 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/lBdJPK5059894.png' },
              { name: 'Sandra Herrera', text: 'Ella ya dio una conferencia en la UNA este año. Mi hija estuvo allí y hasta se tomó una foto con ella.', likes: 13, time: '1 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/mYLibc7485955.png' },
              { name: 'Marcela s gomes', text: 'Estoy tomando un medicamento; el dolor alivia, pero luego vuelve. La doctora me dijo que lo mío es lipedema grado 3. Ahora voy a empezar su tratamiento y estoy muy confiada.', likes: 3, time: '1 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/QDLcmW6815010.png' },
              { name: 'cristina verga', text: 'Vi un reportaje de ella en la televisión esta semana y me gustó muchísimo, pero no pude conseguir acceso a los tés.', likes: 16, time: '1 h', avatar: 'https://media.atomicatpages.net/u/2iUuKTr1YTXchWQ8Oo0D0nLtIwm2/Pictures/CvwteK7529079.png' },
            ].map((comment, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden border border-gray-100">
                  <img src={comment.avatar} alt={comment.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="bg-[#F0F2F5] rounded-2xl px-5 py-3 shadow-sm">
                    <p className="font-bold text-[13px] text-[#385898] mb-1 hover:underline cursor-pointer">{comment.name}</p>
                    <p className="text-[13px] text-gray-800 leading-normal">{comment.text}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-2 ml-3 text-[11px] text-gray-500 font-bold">
                    <button className="hover:underline text-[#65676B]">Curtir</button>
                    <span>·</span>
                    <button className="hover:underline text-[#65676B]">Responder</button>
                    <span>·</span>
                    <div className="flex items-center gap-1 bg-white px-1.5 py-0.5 rounded-full shadow-sm border border-gray-100">
                      <div className="w-3.5 h-3.5 bg-[#1877F2] rounded-full flex items-center justify-center">
                        <ThumbsUp className="w-2.5 h-2.5 text-white" />
                      </div>
                      <span className="text-[#65676B]">{comment.likes}</span>
                    </div>
                    <span>·</span>
                    <span className="text-[#65676B]">{comment.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-6 bg-gray-50 rounded-2xl text-center">
            <p className="text-gray-400 text-xs italic">Cargando más comentarios...</p>
          </div>
        </section>
      </article>

      <footer className="bg-white py-16 px-6 text-center text-[11px] text-gray-400 border-t border-gray-100">
        <div className="max-w-2xl mx-auto space-y-4">
          <p className="font-bold text-gray-500">Protocolo Anti-Lipedema</p>
          <p>Este sitio no forma parte del sitio de Facebook ni de Facebook Inc. Además, este sitio NO está respaldado por Facebook de ninguna manera. FACEBOOK es una marca registrada de FACEBOOK, Inc.</p>
          <p>© 2025 Protocolo Anti-Lipedema. Todos los derechos reservados.</p>
          <div className="flex justify-center gap-6 mt-8">
            <button className="hover:text-white transition-colors">Términos de Uso</button>
            <button className="hover:text-white transition-colors">Privacidad</button>
            <button className="hover:text-white transition-colors">Contacto</button>
          </div>
        </div>
      </footer>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Logo />
      <ProgressBar />

      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {state.currentStep === 'welcome' && <WelcomeStep />}
            {state.currentStep === 'q1' && <Question1 />}
            {state.currentStep === 'q2' && <Question2 />}
            {state.currentStep === 'interstitial' && <InterstitialStep />}
            {state.currentStep === 'q3' && <Question3 />}
            {state.currentStep === 'video1' && <Video1Step />}
            {state.currentStep === 'interstitial_attention' && <InterstitialAttentionStep />}
            {state.currentStep === 'q_food' && <QuestionFood />}
            {state.currentStep === 'q_shame' && <QuestionShame />}
            {state.currentStep === 'q_clothes' && <QuestionClothes />}
            {state.currentStep === 'q_swelling' && <QuestionSwelling />}
            {state.currentStep === 'q_touch_pain' && <QuestionTouchPain />}
            {state.currentStep === 'q_marks' && <QuestionMarks />}
            {state.currentStep === 'q_tried_everything' && <QuestionTriedEverything />}
            {state.currentStep === 'q_natural_solution' && <QuestionNaturalSolution />}
            {state.currentStep === 'q_health_improvement' && <QuestionHealthImprovement />}
            {state.currentStep === 'q_best_time' && <QuestionBestTime />}
            {state.currentStep === 'q_life_change' && <QuestionLifeChange />}
            {state.currentStep === 'q_health_precious' && <QuestionHealthPrecious />}
            {state.currentStep === 'interstitial_transform' && <InterstitialTransformStep />}
            {state.currentStep === 'analyzing_v2' && <AnalyzingV2Step />}
            {state.currentStep === 'result_v2' && <ResultV2Step />}
            {state.currentStep === 'sales_page' && <SalesPageStep />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer / Trust badges */}
      {state.currentStep === 'welcome' && (
        <footer className="max-w-md mx-auto px-6 py-8 border-t border-gray-100 mt-8">
          <div className="flex justify-center gap-8 opacity-40 grayscale">
            <div className="text-[10px] font-bold uppercase">Safe Checkout</div>
            <div className="text-[10px] font-bold uppercase">Privacy Guaranteed</div>
            <div className="text-[10px] font-bold uppercase">Expert Reviewed</div>
          </div>
        </footer>
      )}
    </div>
  );
}
