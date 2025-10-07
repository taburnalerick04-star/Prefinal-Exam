module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define('Course', {
    
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false  
    },
    units: {
      type: DataTypes.INT,
      allowNull: false
    }
    
  });
  Course.associate =  (models)=>{
    Course.hasMany(models.Enrollment)
  }

  return Course;
};