export const up = (pgm) => {
  pgm.addColumns('jobs', {
    owner_id: {
      type: 'VARCHAR(50)',
      references: '"users"(id)',
      onDelete: 'SET NULL',
    },
  });
};

export const down = (pgm) => {
  pgm.dropColumns('jobs', ['owner_id']);
};