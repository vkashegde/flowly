import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Container from '../ui/Container';
import Button from '../ui/Button';

const Hero = () => {
  const { isAuthenticated } = useAuth();
  
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent"></div>
      
      {/* Animated Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

      <Container className="relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-950/50 border border-primary-500/30 mb-8 animate-fade-in">
            <svg className="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-medium text-primary-300">TRUSTED BY 50,000+ CREATORS</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up">
            <span className="text-white">Plan. Track. </span>
            <span className="text-gradient">Flow.</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl md:text-2xl text-white/70 mb-10 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
            The premium productivity OS designed for deep work. Master your tasks, habits, and schedule in one seamless interface.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to={isAuthenticated() ? "/dashboard" : "/login"} className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">
                {isAuthenticated() ? "Go to Dashboard" : "Get Started for Free"}
              </Button>
            </Link>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              Watch Demo
            </Button>
          </div>

          {/* Product Screenshot/Mockup */}
          <div className="relative mt-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-primary-900/20 bg-navy-900/40 backdrop-blur-sm">
              {/* Browser Chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-navy-800/50 border-b border-white/10">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="flex-1 text-center text-xs text-white/40">
                  Flowly Desktop App — Dashboard
                </div>
              </div>
              
              {/* App Interface Mockup */}
              <div className="aspect-video bg-gradient-to-br from-navy-800/50 to-navy-900/50 p-6">
                <div className="grid grid-cols-12 gap-4 h-full">
                  {/* Sidebar */}
                  <div className="col-span-3 bg-navy-800/60 rounded-xl border border-white/5 p-4 space-y-3">
                    <div className="h-4 bg-white/10 rounded w-3/4"></div>
                    <div className="space-y-2">
                      <div className="h-3 bg-white/5 rounded"></div>
                      <div className="h-3 bg-white/5 rounded"></div>
                      <div className="h-3 bg-primary-500/30 rounded"></div>
                      <div className="h-3 bg-white/5 rounded"></div>
                      <div className="h-3 bg-white/5 rounded"></div>
                    </div>
                  </div>
                  
                  {/* Middle Panel */}
                  <div className="col-span-4 bg-navy-800/40 rounded-xl border border-white/5 p-4 space-y-3">
                    <div className="h-4 bg-white/10 rounded w-1/2"></div>
                    <div className="space-y-3">
                      <div className="bg-navy-700/50 rounded-lg p-3 border border-white/5">
                        <div className="h-2 bg-white/10 rounded w-full mb-2"></div>
                        <div className="h-2 bg-white/5 rounded w-3/4"></div>
                      </div>
                      <div className="bg-navy-700/50 rounded-lg p-3 border border-white/5">
                        <div className="h-2 bg-white/10 rounded w-full mb-2"></div>
                        <div className="h-2 bg-white/5 rounded w-2/3"></div>
                      </div>
                      <div className="bg-navy-700/50 rounded-lg p-3 border border-white/5">
                        <div className="h-2 bg-white/10 rounded w-full mb-2"></div>
                        <div className="h-2 bg-white/5 rounded w-4/5"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Main Content */}
                  <div className="col-span-5 bg-navy-800/30 rounded-xl border border-white/5 p-4">
                    <div className="h-4 bg-white/10 rounded w-2/3 mb-4"></div>
                    <div className="bg-navy-700/40 rounded-lg h-40 border border-white/5 mb-3 flex items-center justify-center">
                      <div className="text-white/20 text-xs">Content Area</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-navy-700/30 rounded h-12 border border-white/5"></div>
                      <div className="bg-navy-700/30 rounded h-12 border border-white/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-600/20 to-transparent blur-3xl -z-10 transform translate-y-8"></div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
