import type { ReactElement } from 'react';

const Header = (): ReactElement => {
  return (
    <div style={styles.header}>
       <div style={styles.name}><p>Tertius du Toit</p></div>
       <div style={styles.navButtons}>
         <ul style={{ listStyleType: 'none' }}>
            <li>Contact</li>
         </ul>
       </div>
    </div>
  );
}
  const styles = {
    header: {
      display: 'flex',
      paddingTop: '20px',
      justifyContent: 'space-between',
      fontFamily: 'var(--secondary-font)',
    },
    name: {
      color: 'white',
      mixBlendMode: 'difference' as const,
      marginLeft: '140px',
      cursor: 'default',
    },
    navButtons: {
      mixBlendMode: 'difference' as const,
      color: 'white',
      marginRight: '140px',
      cursor: 'pointer',
    },
  };


export default Header;