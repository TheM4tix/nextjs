type CardProps = {
  title: string;
  body: string;
};

export default function Card({ title, body }: CardProps) {
  return (
    <div className="bg-gradient-to-br from-indigo-900/60 via-purple-900/60 to-black/60 
                    backdrop-blur-md 
                    border border-white/10 
                    rounded-2xl 
                    p-6 
                    shadow-xl 
                    hover:shadow-2xl 
                    hover:scale-[1.02] 
                    transition-all 
                    duration-300 
                    text-white">
      
      <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-pink-400 to-indigo-400 bg-clip-text text-transparent">
        {title}
      </h3>

      <p className="text-gray-300 leading-relaxed">
        {body}
      </p>
    </div>
  );
}