module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define('Student', {
    
    fullname: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false
    }
    
  });
  Student.associate =  (models)=>{
    Student.belongsTo(models.Enrollment)
  }

  return Student;
};
