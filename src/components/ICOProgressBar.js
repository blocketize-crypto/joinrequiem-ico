import React from 'react';

const ICOProgressBar = ({ totalInvested, goalAmount = 1000 }) => {
  const progressPercentage = Math.min((totalInvested / goalAmount) * 100, 100);
  const remainingAmount = Math.max(goalAmount - totalInvested, 0);
  
  return (
    <div className="bg-transparent border border-white/20 text-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-2xl animate-slide-up mb-6 lg:mb-8">
      <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-center">ICO Progress</h3>
      
      {/* Progress Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border border-white/20 text-center">
          <div className="text-white/90 text-sm sm:text-base font-medium mb-2">Raised</div>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-bold break-words">{totalInvested.toFixed(3)} BNB</div>
        </div>
        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border border-white/20 text-center">
          <div className="text-white/90 text-sm sm:text-base font-medium mb-2">Goal</div>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-bold break-words">{goalAmount.toFixed(3)} BNB</div>
        </div>
        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border border-white/20 text-center sm:col-span-2 lg:col-span-1">
          <div className="text-white/90 text-sm sm:text-base font-medium mb-2">Remaining</div>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-bold break-words">{remainingAmount.toFixed(3)} BNB</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative">
        <div className="text-center mb-4">
          <span className="text-2xl sm:text-3xl font-bold">{progressPercentage.toFixed(1)}%</span>
        </div>
        
        <div className="relative h-6 sm:h-8 bg-white/10 rounded-full overflow-hidden border border-white/20">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-white/80 to-white/60 rounded-full transition-all duration-1000 ease-out shadow-lg"
            style={{ width: `${progressPercentage}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          </div>
          
          {/* Progress markers */}
          <div className="absolute top-0 left-1/4 h-full w-0.5 bg-white/30"></div>
          <div className="absolute top-0 left-1/2 h-full w-0.5 bg-white/30"></div>
          <div className="absolute top-0 left-3/4 h-full w-0.5 bg-white/30"></div>
        </div>
        
        {/* Progress milestones */}
        <div className="flex justify-between mt-3 sm:mt-4 text-xs sm:text-sm text-white/60">
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
};

export default ICOProgressBar;