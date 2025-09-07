import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';

const Colabrator = ({ colab }) => {

  const users = useSelector((store) => store.cards.users);

  const collaborators = useMemo(() => {
    return users.filter((user) => colab.includes(user.id));
  }, [colab, users]);

  if (!collaborators || collaborators.length === 0) {
    return <p className="no-collabs">No collaborators available.</p>;
  }

  return (
    <div className="collab-container">
      <h1>Project Collaborators</h1>
      <div className="collab-grid">
        {collaborators.map((person) => (
          <div className="collab-card" key={person.id}>
            <div className="collab-image">
              <img src={person.image} alt={person.Name} />
            </div>
            <div className="collab-info">
              <h4>{person.Name}</h4>
              <p>{person.Designation}</p>
              <p>{person.Description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Colabrator;
