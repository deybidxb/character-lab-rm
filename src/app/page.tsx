'use client';
import { StarfieldBackground } from '@/components/ui/starfield';
import LoginForm from '@/features/auth/components/LoginForm';

const Home = () => {
  return (
    <div className="w-dvw h-dvh home">
      <StarfieldBackground>
        <div className="w-3/4 h-full mx-auto container">
          <div className="hero-container w-full h-full flex items-center justify-center">
            <div className=" w-3/5 mx-auto  h-3/5 flex items-center justify-center  bg-white/10 rounded-4xl backdrop-blur-sm border-2 border-white/5">
              <LoginForm />
            </div>
          </div>
        </div>
      </StarfieldBackground>
    </div>
  );
};

export default Home;
