import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchContacts } from '../../redux/contactsOps';
import { selectLoading, selectError } from '../../redux/contactsSlice';
import ContactForm from '../ContactForm/ContactForm';
import ContactList from '../ContactList/ContactList';
import SearchBox from '../SearchBox/SearchBox';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import styles from './App.module.css';

const App = () => {
  const dispatch = useDispatch();
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <p className={styles.subtitle}>Your personal directory</p>
      </div>

      <div className={styles.card}>
        <h2 className={styles.sectionTitle}>Add Contact</h2>
        <ContactForm />
      </div>

      <div className={styles.card}>
        <h2 className={styles.sectionTitle}>Contacts</h2>
        <SearchBox />
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        <ContactList />
      </div>
    </div>
  );
};

export default App;
