import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Container from '../ui/Container';
import Button from '../ui/Button';

const CTA = () => {
  const { isAuthenticated } = useAuth();
  
  return (
    <section className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent"></div>

      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* CTA Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800/50 to-navy-900/50 border border-white/10 p-12 md:p-16 text-center backdrop-blur-sm">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '40px 40px'
              }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                Ready to find your flow?
              </h2>
              <p className="text-lg sm:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
                Join thousands of high-performers using Flowly to reclaim their time and focus on what truly matters.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                <Link to={isAuthenticated() ? "/dashboard" : "/login"} className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto">
                    {isAuthenticated() ? "Go to Dashboard" : "Get Started for Free"}
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Contact Sales
                </Button>
              </div>

              {/* Disclaimer */}
              <p className="text-sm text-white/40">
                No credit card required. Cancel anytime.
              </p>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-primary-600/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTA;
