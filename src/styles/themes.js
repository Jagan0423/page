// Theme configurations for different languages
export const getThemeStyles = (language) => {
  const isRTL = ['ar'].includes(language);
  
  return {
    direction: isRTL ? 'rtl' : 'ltr',
    fontFamily: isRTL 
      ? "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      : "'Roboto', 'Arial', sans-serif",
    
    container: {
      textAlign: isRTL ? 'right' : 'left',
      fontFamily: isRTL 
        ? "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        : "'Roboto', 'Arial', sans-serif"
    },
    
    header: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      textAlign: isRTL ? 'right' : 'left'
    },
    
    formGroup: {
      textAlign: isRTL ? 'right' : 'left'
    },
    
    actions: {
      textAlign: isRTL ? 'left' : 'right'
    }
  };
};