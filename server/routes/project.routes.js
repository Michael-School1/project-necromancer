import express from 'express'
import projectCtrl from '../controllers/project.controller.js'
import authCtrl from '../controllers/auth.controller.js'

const router = express.Router()

router.route('/api/projects')
  .get(projectCtrl.list)
  .post(authCtrl.requireSignin, projectCtrl.create)

router.route('/api/projects/mine')
  .get(authCtrl.requireSignin, projectCtrl.listMine)

router.route('/api/projects/:projectId')
  .get(projectCtrl.read)
  .put(authCtrl.requireSignin, projectCtrl.isOwner, projectCtrl.update)
  .delete(authCtrl.requireSignin, projectCtrl.isOwner, projectCtrl.remove)

router.route('/api/projects/:projectId/resurrect')
  .post(authCtrl.requireSignin, projectCtrl.resurrect)

router.route('/api/projects/:projectId/abandon')
  .post(authCtrl.requireSignin, projectCtrl.abandon)

router.route('/api/projects/:projectId/revive')
  .put(authCtrl.requireSignin, projectCtrl.revive)

router.route('/api/projects/:projectId/respects')
  .post(projectCtrl.payRespects)

router.param('projectId', projectCtrl.projectByID)

export default router
