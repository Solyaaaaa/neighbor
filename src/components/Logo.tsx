interface LogoProps {
  size?: 'small' | 'medium' | 'large';
}

export function Logo({ size = 'medium' }: LogoProps) {
  const sizes = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-20 h-20'
  };

  return (
    <div className={`${sizes[size]} relative flex items-center justify-center`}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#E8DED2] to-[#D4C4B0] rounded-full shadow-md" />
      <div className="relative w-full h-full flex items-center justify-center">
        {/* House icon made with CSS primitives */}
        <div className="relative" style={{ width: '60%', height: '60%' }}>
          {/* Roof */}
          <div 
            className="absolute top-0 left-1/2 -translate-x-1/2 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-[#8B7B6A]"
            style={{
              width: 0,
              height: 0,
              borderLeftWidth: size === 'small' ? '6px' : size === 'medium' ? '8px' : '12px',
              borderRightWidth: size === 'small' ? '6px' : size === 'medium' ? '8px' : '12px',
              borderBottomWidth: size === 'small' ? '6px' : size === 'medium' ? '8px' : '12px',
            }}
          />
          {/* House body */}
          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-[#8B7B6A] rounded-sm"
            style={{
              width: '70%',
              height: '60%',
            }}
          >
            {/* Door */}
            <div 
              className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-[#FAF8F5] rounded-t-sm"
              style={{
                width: '35%',
                height: '50%',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
