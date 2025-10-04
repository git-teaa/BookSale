import mongoose from "mongoose";

export const isValidObjectId = (id, res) => {
  console.log("dışardayıım");
  if (!mongoose.Types.ObjectId.isValid(id)) {
    console.log("İçerdeyiiim");
    return res.status(400).json({
      error: "Object id is not valid",
    });
  }
};

export const findDocumentById = async (model, id, res) => {
  try {
    const document = await model.findById(id);

    if (!document) {
      res.status(404).json({
        error: `The ${model.modelName} is not exist`,
      });
      return null;
    }
    return document;
  } catch (error) {
    if (error.name === "ValidationError") {
      const ValidationErrors = {};

      for (let field in error.errors) {
        ValidationErrors[field] = error.errors[field].message;
      }

      return res.status(400).json({
        error: "Validation Error",
        ValidationErrors,
      });
    } else {
      console.log(`Error while finding ${model.modelName} by ID`, error);
      return res.status(500).json({
        error: "Internal Server Error",
      });
    }
  }
};

export const checkValidationErrors = async (err, errorWhere, res) => {
  if (err.name === "ValidationError") {
    const ValidationErrors = {};

    for (let field in err.errors) {
      ValidationErrors[field] = err.errors[field].message;
    }

    return res.status(400).json({
      error: "Validation Error",
      ValidationErrors,
    });
  } else {
    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};
