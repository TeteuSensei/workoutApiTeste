import ExercisesControllerFactory from "../../../controller/factories/exercises-controller-factory"

const get = async (req, res) => {
    const controller = ExercisesControllerFactory.create()
    controller.execute(req, res)
}

export { get }
