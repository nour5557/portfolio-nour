const SingleContactSocial = ({ Icon, link }) => {
  return (
    <div className="text-2xl h-12 w-12 border border-pink text-pink rounded-full p-3 flex items-center justify-center ">
      <a href={link} className="cursor-pointer" 
      target="_blank"
      rel="noopener noreferrer">
        <Icon />
      </a>
    </div>
  );
};

export default SingleContactSocial;
