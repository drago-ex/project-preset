<?php declare(strict_types=1);

namespace App\Presentation;

use App\Core\Settings\SettingsRequire;
use App\Model\Page\PageMenu;
use App\Presentation\Backend\Permission\Component\Roles\RolesRepository;
use Drago\Localization\TranslatorAdapter;
use Drago\Permission\Authorization;
use Nette\Application\UI\Presenter;
use Nette\DI\Attributes\Inject;
use Throwable;


/**
 * Every presenter is checked by the ACL (drago-ex/permission): its page and its signals, with the presenter name
 * as the resource, so each presenter needs its resource in the acl.neon next to it.
 * @property-read BaseTemplate $template
 */
abstract class BasePresenter extends Presenter
{
	use TranslatorAdapter;
	use Authorization;
	use SettingsRequire;

	/** Static pages of the front menu (project-static-page), cached. */
	#[Inject]
	public PageMenu $pageMenu;

	/** Custom roles of project-permission, whose titles the user menu of the administration shows. */
	#[Inject]
	public RolesRepository $rolesRepository;


	/** @throws Throwable */
	protected function beforeRender(): void
	{
		parent::beforeRender();

		// only the front layout shows the menu of static pages
		if (str_starts_with((string) $this->getName(), 'Front:')) {
			$this->template->menuPages = $this->pageMenu->getItems();
		}

		// the user menu of the administration names the custom roles of the signed-in user by their titles
		if (str_starts_with((string) $this->getName(), 'Backend:') && $this->getUser()->isLoggedIn()) {
			$this->template->roleTitles = $this->rolesRepository->getTitles();
		}
	}
}
